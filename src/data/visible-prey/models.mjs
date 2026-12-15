// All amounts are in the displayed units. The same functions supply the reader and ebook.
const R=(name,min,max,step,start)=>({name,min,max,step,start})
const S=(name,options,start)=>({name,options,start})
const book={}
function add(key,note,inputs,results,fn,cases){book[key]={note,inputs,results:results.split(';'),fn,cases}}
const recovery=x=>[100-x,100*x/(100-x)]
const drawdown=key=>add(key,'Start with $100. No new deposits, fees or taxes.',[R('Drawdown %',0,95,1,key==='13-137'?88:67)],'Balance $;Gain needed %',recovery,key==='13-137'?[[10],[20],[50],[53],[67],[88],[90]]:[[0],[20],[50],[67],[88],[95]])
add('1-85','Borrow £100 million, sell at DM 2.80 and buy the pounds back. Ignore interest and costs.',[R('Marks per pound',2.2,3.2,.01,2.5)],'Sale DM m;Buyback DM m;Gross profit DM m',x=>[280,100*x,280-100*x],[[2.5],[2.8],[3.1]])
add('2-123','A developer owes $10 million against property worth 400 million baht. The property value stays fixed. Interest is 5% a year, before any hedging or refinancing.',[R('Baht per dollar',25,60,.1,56.1)],'Debt ฿ m;Debt / assets %;Equity ฿ m;Annual interest ฿ m',x=>[10*x,2.5*x,400-10*x,x*.5],[[25],[35],[40],[45],[56.1]])
add('3-110','Short one index future at 7,000 points, HK$50 a point. Ignore funding, fees and further margin calls.',[R('Exit points',4000,9000,10,7800),R('Initial margin HK$',25000,100000,1000,50000)],'Gross profit HK$;Return on margin %',(x,y)=>[(7000-x)*50,(7000-x)*5000/y],[[4000,50000],[6200,50000],[7000,50000],[7800,50000]])
add('4-75','Start with $100 million of equity and fixed debt. No early closeout or fresh capital.',[R('Assets / equity ×',1,50,1,44),R('Asset return %',-5,5,.1,.3)],'Assets $m;Borrowed $m;Equity return %;Equity left $m;Wipeout decline %',(x,y)=>[100*x,100*(x-1),x*y,100+x*y,100/x],[[1,-3],[30,-3],[44,.3],[44,-3]])
add('5-153','Long March, short April. Entry spread $2.49 per MMBtu, 10,000 MMBtu per leg. No fees.',[R('Matched spreads',1000,100000,1000,50000),R('Final spread $',0,4,.01,.75)],'Gross profit $m;Value of one cent $',(x,y)=>[x*(y-2.49)/100,x*100],[[50000,2.49],[50000,2.05],[50000,.75],[100000,.75]])
add('5-249','Uniform volume and participation throughout. Real liquidity can vanish during an exit.',[R('Position',1000,100000,1000,50000),R('Daily volume',5000,100000,1000,20000),R('Participation %',1,30,1,10),R('Days funded',1,90,1,15)],'Exit days;Spare days;Coverage ×',(q,v,p,d)=>[100*q/v/p,d-100*q/v/p,d*v*p/(100*q)],[[50000,20000,20,15],[50000,20000,10,15],[50000,10000,5,15]])
const thu=100*1.0201*.9536*.8867*.8857
add('6-176','Apply the five published simulated returns to $100 million. Reduce exposure after Thursday and earn zero on cash.',[R('Exposure kept %',0,100,1,0)],'Thursday $m;Friday $m;Fully invested $m',x=>[thu,thu*(1+.2367*x/100),thu*1.2367],[[0],[50],[100]])
add('6-276','Equal weights and volatility with the same correlation across pairs. Effective count measures equivalent variance.',[R('Strategies',1,20,1,17),R('Correlation',0,1,.01,.59)],'Effective count;Relative volatility %',(n,r)=>[n/(1+(n-1)*r),100*Math.sqrt(r+(1-r)/n)],[[10,0],[10,.8],[17,.59],[17,1]])
add('7-106','Protection sold. First-order estimate with constant risky duration. One basis point is 0.01 percentage point.',[R('Notional $bn',1,100,1,65),R('Duration in years',1,9,.1,5.5),R('Widening in bp',0,100,1,44)],'Loss per bp $m;Total loss $m',(n,d,b)=>[n*d/10,n*d*b/10],[[1,5,1],[1,5,10],[65,5,20],[65,5.5,1],[65,5.5,44],[65,5.5,80]])
add('8-70','A $100 million long equity swap without financing charges or netting. Collateral stays fixed.',[R('Collateral %',5,50,1,25),R('Equity move %',-40,40,1,-17)],'Leverage ×;Profit $m;Collateral return %;Uncovered loss $m',(c,x)=>[100/c,x,x*100/c,Math.max(0,-x-c)],[[10,20],[10,-20],[25,10],[25,-17],[10,-17]])
const bank=name=>S(name,['Wait','Sell'],1)
add('8-210','Each bank is owed $100. The four payoffs are invented to show the cost of racing to sell.',[bank('Bank A'),bank('Bank B')],'A recovers $;B recovers $;Joint recovery $;Joint loss $;A loses $;B loses $',(a,b)=>{const [x,y]=[[80,80],[50,95],[95,50],[60,60]][2*a+b];return [x,y,x+y,200-x-y,100-x,100-y]},[[0,0],[0,1],[1,0],[1,1]])
add('9-156','Ten million ounces marked at $35 initially. Hold the principal fixed. Ignore other collateral and interest.',[R('Starting LTV %',10,80,1,50),R('Silver $/oz',5,55,.1,10.8)],'Collateral $m;Debt $m;Current LTV %;Equity $m',(p,x)=>[10*x,3.5*p,35*p/x,10*x-3.5*p],[[50,48.7],[50,35],[50,17.5],[50,10.8]])
add('10-79','Both legs start at $25,000 per tonne. Ignore costs. A mark on the short need not equal cash due today. Future revenue cannot pay a call today.',[R('Tonnes',10000,150000,1000,100000),R('Futures $/t',20000,105000,100,50000),R('Physical $/t',20000,105000,100,30000)],'Futures profit $m;Revenue change $m;Net change $m;Loss on the short $m',(q,f,p)=>[q*(25000-f)/1e6,q*(p-25000)/1e6,q*(p-f)/1e6,q*Math.max(0,f-25000)/1e6],[[100000,30000,30000],[100000,50000,30000],[100000,100000,50000]])
add('11-122','Sell short at €210.85. No borrow cost, dividend, margin or execution constraint. Peak prices are hypothetical fills.',[R('Shares sold',1000,20000,100,10000),R('Buyback €',0,1100,.01,1005.01)],'Proceeds €;Buyback cost €;Gross profit €',(q,p)=>[q*210.85,q*p,q*(210.85-p)],[[10000,140],[10000,350],[10000,520],[10000,1005.01]])
add('11-305','Both inputs use all ordinary shares as the denominator. Shares on loan are a proxy for possible demand, not guaranteed buying.',[R('Effective float %',1,60,.1,5.6),R('On loan %',0,30,.1,12.8)],'Scarcity ×;Gap in points',(f,q)=>[q/f,q-f],[[30,12.8],[12.8,12.8],[5.6,12.8],[10.6,12.8]])
add('12-81','Start each side at $100 million. Ignore borrowing costs, dividends and interim margin calls.',[R('Price / entry ×',0,5,.01,2.5)],'Long profit $m;Short profit $m',x=>[100*(x-1),100*(1-x)],[[0],[1],[2.5],[5]])
add('12-165','One share starts at $100. The put costs $10 and has a $100 strike. Compare profits at expiry before financing.',[R('Final price $',0,250,1,150)],'Short profit $;Put profit $',x=>[100-x,Math.max(0,100-x)-10],[[50],[100],[150],[250]])
drawdown('13-137')
add('13-243','Invest $10,000 in fractional shares at selected 2021 prices before the split. No fees or taxes. The peak was not a guaranteed fill.',[S('Entry',['Early rabbit · Jan 4 · $17.25','Adventurous rabbit · Jan 22 · $65.01','Late rabbit · Jan 27 · $347.51','Moon rabbit · Jan 28 · $483'],0),S('Exit',['Jan 28 · $483','Jan 29 · $325','Feb 19 · $40.59'],2)],'Final value $;Return %',(a,b)=>{const k=[483,325,40.59][b]/[17.25,65.01,347.51,483][a];return [10000*k,100*(k-1)]},Array.from({length:12},(_,i)=>[Math.floor(i/3),i%3]))
add('14-82','Start with $100 million in equity. Long infrastructure, short software. Ignore fees and financing.',[R('Long $m',0,300,5,200),R('Short $m',0,300,5,100),R('Infrastructure %',-50,50,1,-25),R('Software %',-50,50,1,15)],'Long profit $m;Short profit $m;Total profit $m;Gross exposure / equity ×;Equity $m',(l,s,a,b)=>[l*a/100,-s*b/100,(l*a-s*b)/100,(l+s)/100,100+(l*a-s*b)/100],[[200,100,25,15],[200,100,-25,-15],[200,100,-25,15]])
add('14-200','Measure both changes against the original mark. No financing, hedging, market impact or taxes. This is a fictional purchase.',[R('Original mark $bn',1,10,.1,5),R('Discount %',0,25,1,10),R('Move from mark %',-30,30,1,-5)],'Seller receives $m;Discount $m;Buyer exits $m;Buyer profit $m',(b,d,m)=>[10*b*(100-d),10*b*d,10*b*(100+m),10*b*(d+m)],[[5,10,-20],[5,10,-10],[5,10,-5],[5,10,5]])
drawdown('14-262')
add('15-71','Simple interest over 365 days, assuming constant yield, stable principal and uninterrupted access.',[R('Deposit $',100000,5000000,100000,1000000),R('Annual rate %',0,25,.1,19.5)],'Annual income $;Daily income $',(b,y)=>[b*y/100,b*y/36500],[[1000000,5],[1000000,18],[1000000,19.5],[1000000,25]])
add('15-154','Compare selling at $0.995 with waiting. Invented quantities, full execution, no yield, costs or slippage.',[R('Units of UST',100000,10000000,100000,1000000),R('Later price $',0,1,.001,.2)],'Early proceeds $;Later proceeds $;Early discount $;Early advantage $',(q,p)=>[q*.995,q*p,q*.005,q*(.995-p)],[[1000000,1],[1000000,.995],[1000000,.75],[1000000,.2],[1000000,0]])
add('16-105','Imagine $100 million of collateral. Debt stays fixed through the fall. The last two rows are separate ways to restore the starting ratio. No interest, fees, hedges or forced sales. This is a fictional loan.',[R('Starting LTV %',10,80,1,74),R('Price fall %',0,80,.1,10)],'Debt $m;Collateral $m;Current LTV %;Equity $m;A. Add collateral $m;B. Repay debt $m',(l,d)=>[l,100-d,100*l/(100-d),100-d-l,d,l*d/100],[[74,0],[74,10],[74,13],[74,14.9],[74,15],[74,26]])
add('17-49','A single future payment of £100 million at a constant annual rate. Real pensions involve many payments and actuarial assumptions.',[R('Discount rate %',0,8,.1,4.2),R('Years',1,40,1,30)],'Present value £m',(r,n)=>[100/(1+r/100)**n],[[2,30],[4.2,30],[5,30]])

// Controls that change a price preserve the reader's own position size.
const preset=(id,...rows)=>{book[id].picks=rows.map(([title,choose])=>[title,typeof choose==='number'?()=>book[id].cases[choose]:choose])}
preset('1-85',['Back to DM 2.80',1],['Sterling rises',2])
preset('2-123',['Before the break',0],['Equity hits zero',2])
preset('3-110',['Futures fall',1],['Back to 7,000',2])
preset('4-75',['No leverage, −3%',0],['44×, −3%',3])
preset('5-153',['Entry spread',([q])=>[q,2.49]],['Replay the fall',([q])=>[q,.75]])
preset('5-249',['Room to get out',0],['Liquidity dries up',2])
preset('6-176',['Exit',0],['Keep half',1],['Keep it all',2])
preset('6-276',['Independent',([n])=>[n,0]],['Identical returns',([n])=>[n,1]])
preset('7-106',['One basis point',([n,d])=>[n,d,1]],['Eighty basis points',([n,d])=>[n,d,80]])
preset('8-70',['Thin collateral',4],['A rising stock',0])
preset('8-210',['Both wait',0],['A sells first',2],['Both sell',3])
preset('9-156',['Opening price',([r])=>[r,35]],['Silver Thursday',([r])=>[r,10.8]])
preset('10-79',['Match the two prices',([q,f])=>[q,f,f]])
preset('11-122',['Victor’s thesis',([q])=>[q,140]],['Monday close',([q])=>[q,520]],['Tuesday peak',([q])=>[q,1005.01]])
preset('11-305',['Widen the float',3],['Equal supply and loans',1])
preset('12-81',['Worthless',0],['Entry price',1],['Fivefold',3])
preset('12-165',['Below the strike',0],['At the strike',1],['A rally',3])
preset('13-137',['Half lost',2],['Nine tenths lost',6])
preset('14-82',['Both fall',1],['Both rise',0])
preset('14-200',['Buyer breaks even',([b,d])=>[b,d,-d]],['Keep falling',0])
preset('14-262',['Half lost',2],['Down 95%',5])
preset('15-71',['At 18%',([q])=>[q,18]],['At 19.5%',([q])=>[q,19.5]])
preset('15-154',['Back to par',([q])=>[q,1]],['Half a cent off',([q])=>[q,.995]],['Down to zero',([q])=>[q,0]])
preset('16-105',['Fall of 13%',([r])=>[r,13]],['Fall of 14.9%',([r])=>[r,14.9]],['Fall of 15%',([r])=>[r,15]])
preset('17-49',['Thirty years at 2%',0],['Thirty years at 5%',2])

// Values compared in each strip have a common unit and a common zero.
// The same functions and captions generate the default plate in print.
const compare=(id,labels,values)=>{book[id].compare={labels,values}}
const pair=(id,a,b)=>compare(id,[book[id].results[a],book[id].results[b]],(_,v)=>[v[a],v[b]])
pair('1-85',0,1)
compare('2-123',['Property ฿ m','Debt ฿ m'],(_,v)=>[400,v[0]])
compare('4-75',['Assets after the move $m','Borrowed $m'],(_,v)=>[v[1]+v[3],v[1]])
compare('5-249',['Exit days','Days funded'],(x,v)=>[v[0],x[3]])
pair('8-210',4,5)
pair('9-156',0,1)
pair('11-122',0,1)
compare('11-305',['Effective float %','On loan %'],x=>x)
compare('13-137',['Start $','Balance $'],(_,v)=>[100,v[0]])
pair('14-200',0,2)
compare('14-262',['Start $','Balance $'],(_,v)=>[100,v[0]])
pair('15-154',0,1)
pair('16-105',0,1)
export function relativeWidths(rows) {
 const scale=Math.max(...rows,1e-12)
 return rows.map(v=>Math.round(v/scale*10000)/100)
}
const read=(id,diff,...texts)=>{book[id].reading={select:(x,v)=>{const d=diff(x,v);return Math.abs(d)<1e-8?1:d<0?0:2},texts}}
read('2-123',(_,v)=>v[2],'The dollar loan now exceeds the value of the property.','Sell the property and it would just cover the principal.','The property is still worth more than the debt.')
read('5-249',(_,v)=>v[1],'Funding runs out before the last trade.','The last trade uses the last day.','There is still time after the last trade.')
read('8-210',([a,b])=>a+b-1,'Cooperation protects more of the joint claim.','One bank races ahead. The other pays for waiting.','Both run for the door. The joint loss doubles.')
read('10-79',(_,v)=>v[2],'The short gets the worse of the mismatch.','The price effects cancel. The payment dates can still differ.','The price gap favours the producer here.')
read('11-305',(_,v)=>v[1],'Estimated float exceeds shares on loan.','The two estimates meet.','More shares are on loan than the estimated float.')
read('15-154',(_,v)=>v[3],'Waiting pays more in this scenario.','The two exits pay the same.','The earlier exit pays more in this scenario.')
read('16-105',(_,v)=>v[2]-87,'Below the 87% comparison line. The call trigger is undisclosed.','At the 87% line. A right can arise without a sale.','Past 87% in the example. A right can arise without a sale.')

// Episode 18. Illustrated BRTI scenarios. The debt is held fixed at $200m.
// Neither a wallet balance nor a daily low is an observation of the lender's books.
const debt=200_000_000, target=.74, limit=.87
function coverage(units,price) {
 const collateral=price*units
 const toAdd=Math.max(0,debt/target-collateral)
 return [100*debt/collateral,debt/(units*limit),debt/(units*target),toAdd/price,toAdd/1e6,Math.max(0,debt-collateral*target)/1e6]
}
const cost='LTV %;87% line $;74% mark $;Extra BTC to 74%;Extra value $m;Or pay down $m'
add('18-34','Assume a $200m balance, exactly 74% at opening and no changes. Use $50,847 as a stand-in for the index. Compare two ways back to 74%, before fees.',[R('Starting price $',58000,60500,.01,60000)],'Opening BTC;'+cost,
 mark=>{const q=debt/(mark*target);return [q,...coverage(q,50847)]},[[58000],[59000],[59500],[60000],[60500]])
add('18-75','Change the number of coins the lender counts. The two costs are alternatives at a fixed price, ignoring fees, notice and price changes in transit. Debt stays at $200m until a payment.',[R('BTC credited',4000,10000,.1,6433.8),R('Price per BTC $',25000,60000,.01,47547.36)],cost,coverage,
 [[4660,50736.44],[5141.3,42277.47],[5566.8,42277.47],[6033.8,40857.68],[6433.8,47547.36],[6433.8,47264],[6433.8,45683.29],[6033.8,45683.29],[6433.8,42000],[6433.8,40000],[6433.8,38000],[6433.8,36000],[6433.8,35000]])
preset('18-34',['Start at $59,500',2],['Start at $60,000',3],['Start at $60,500',4])
preset('18-75',['Before Friday’s deliveries',1],['One more delivery',2],['December 14',6],['Remove 400 BTC',7],['At $35,000',12])
compare('18-34',['87% line $','Screen price $'],(_,v)=>[v[2],50847])
compare('18-75',['87% line $','Price per BTC $'],(x,v)=>[v[1],x[1]])
for(const [id,index] of [['18-34',1],['18-75',0]]){
 read(id,(_,v)=>v[index]-87,'Below the 87% comparison line. The call trigger is undisclosed.','At the 87% line. A right can arise without a sale.','Past 87% in the example. A right can arise without a sale.')
}
export default book
