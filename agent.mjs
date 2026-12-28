export function analyze(account, payments, threshold = 1000) {
  let incoming = 0, outgoing = 0, largest = 0; const alerts = []; const counterparties = {};
  for (const p of payments) {
    const amount = Number(p.amount || 0); largest = Math.max(largest, amount);
    const asset = p.asset_type === 'native' ? 'XLM' : (p.asset_code || p.asset_type || 'unknown');
    if (p.to === account) { incoming += amount; if (p.from) counterparties[p.from] = (counterparties[p.from] || 0) + amount; }
    if (p.from === account) { outgoing += amount; if (p.to) counterparties[p.to] = (counterparties[p.to] || 0) + amount; }
    if (amount >= threshold) alerts.push({kind:'large_payment', amount, asset, tx:p.transaction_hash});
    if (p.type === 'create_account') alerts.push({kind:'account_created', tx:p.transaction_hash});
  }
  const topCounterparties = Object.entries(counterparties).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([id,total])=>({id,total}));
  const riskScore = Math.min(100, alerts.length * 25 + (largest >= threshold * 10 ? 25 : largest >= threshold ? 10 : 0) + (topCounterparties.length === 1 && payments.length > 3 ? 10 : 0));
  const riskLevel = riskScore >= 50 ? 'high' : riskScore >= 25 ? 'medium' : 'low';
  return {incoming, outgoing, net: incoming - outgoing, largest, payments: payments.length, riskScore, riskLevel, topCounterparties, alerts};
}
if (process.argv[1] && import.meta.url === new URL('file://' + process.argv[1]).href) {
  const account = process.argv[2] || 'GDY2OKTWQNRJWOCLD2WPDJHKZCPZFMPHRKGOS2FEZGHXDJNGCAPDFTRH';
  const base = process.env.HORIZON || 'https://horizon-testnet.stellar.org';
  if (account === '--self-test') {
    const r = analyze('GABC', [{from:'GXYZ', to:'GABC', amount:'1500', asset_type:'native', transaction_hash:'demo'}]);
    if (!(r.incoming === 1500 && r.alerts.length === 1 && r.riskScore >= 25 && r.topCounterparties[0].id === 'GXYZ')) throw new Error('self-test failed');
    console.log('self-test passed', r);
  } else {
    let balances = [], balanceNote = 'ok';
    try { const a = await fetch(base + '/accounts/' + account); if (!a.ok) throw new Error('account ' + a.status); balances = (await a.json()).balances; } catch (e) { balanceNote = 'balances unavailable: ' + e.message; }
    const pay = await fetch(base + '/accounts/' + account + '/payments?limit=50&order=desc').then(r => { if (!r.ok) throw new Error('payments ' + r.status); return r.json(); });
    console.log(JSON.stringify({account, balances, balanceNote, summary: analyze(account, pay._embedded.records), latestTx: pay._embedded.records[0]?.transaction_hash}, null, 2));
  }
}
