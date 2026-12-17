// Fictional demonstration data only.
const seed=()=>({
 children:[
  {id:1,name:'Anbu K.',grade:6,school:'Govt Middle School, Erode',lang:'Tamil',hist:[{school:'Panchayat School, Salem',to:'2025-11'}],scores:{Maths:[62,55,48,40,34],Science:[70,72,68,75,74],English:[50,52,55,58,60],Tamil:[80,82,85,84,86]},notes:[{by:'Teacher',t:'Struggles with fractions after relocation.'}],health:[{t:'Vision check follow-up due in January (consent given).'}],att:[1,1,0,0,1,0,0,1,1,1]},
  {id:2,name:'Meena S.',grade:7,school:'Govt High School, Sathyamangalam',lang:'English',hist:[],scores:{Maths:[75,78,80,82,85],Science:[66,70,72,74,76],English:[88,86,90,91,92],Tamil:[70,72,71,74,75]},notes:[{by:'Parent',t:'Enjoys science projects.'}],health:[],att:[1,1,1,1,1,1,1,0,1,1]}],
 mentors:[
  {id:1,name:'Divya R.',subj:['Maths','Science'],lang:['Tamil','English'],days:['Mon','Wed','Sat'],style:'visual'},
  {id:2,name:'Karthik P.',subj:['English','Tamil'],lang:['Tamil'],days:['Tue','Thu'],style:'stories'},
  {id:3,name:'Farida N.',subj:['Maths','English'],lang:['English','Tamil'],days:['Mon','Fri','Sat'],style:'practice'}],
 sessions:[],
 res:[
  {id:1,t:'Fractions worksheet',s:'Maths',g:6,k:'Worksheet',b:'Fractions: 1/2 + 1/4 = 3/4. Practise 10 sums.'},
  {id:2,t:'Plants and sunlight notes',s:'Science',g:6,k:'Notes',b:'Plants make food using sunlight, water and air.'},
  {id:3,t:'Simple sentences video',s:'English',g:6,k:'Video',b:'Video (online only): subject + verb + object.'},
  {id:4,t:'தமிழ் எழுத்துப் பயிற்சி',s:'Tamil',g:7,k:'Worksheet',b:'எழுத்துகளைப் படித்து எழுதுங்கள்.'},
  {id:5,t:'Decimals practice',s:'Maths',g:7,k:'PDF',b:'Decimals: 0.5 = 1/2. Solve 8 problems.'}],
 saved:[],cached:[],
 acts:[
  {id:1,t:'Free maths remedial class',c:'Remedial',l:'Erode',d:'2026-12-20',reg:false},
  {id:2,t:'Kabaddi training camp',c:'Sports',l:'Sathyamangalam',d:'2026-12-22',reg:false},
  {id:3,t:'Science craft workshop',c:'Workshop',l:'Erode',d:'2026-12-28',reg:false},
  {id:4,t:'Community reading circle',c:'Community',l:'Salem',d:'2027-01-05',reg:false}],
 sup:[],
 ann:[{id:1,en:'Submission of Term-2 formative assessment portfolio is mandatory by 20 Dec; parents must countersign.',ta:'இரண்டாம் பருவ மதிப்பீட்டு கோப்பை டிசம்பர் 20க்குள் சமர்ப்பிக்க வேண்டும்; பெற்றோர் கையொப்பமிட வேண்டும்.',simple:'Please send your child\'s term-2 file to school by 20 December. Sign it.',simpleTa:'டிசம்பர் 20க்குள் குழந்தையின் கோப்பை பள்ளியில் கொடுங்கள். கையொப்பம் இடுங்கள்.'},
  {id:2,en:'Remedial instruction commences Monday for students below the proficiency benchmark.',ta:'தேர்ச்சி அளவுக்குக் குறைவான மாணவர்களுக்கு திங்கள் முதல் சிறப்பு வகுப்பு தொடங்கும்.',simple:'Extra help classes start Monday for children who need more practice.',simpleTa:'கூடுதல் பயிற்சி தேவைப்படும் குழந்தைகளுக்கு திங்கள் முதல் சிறப்பு வகுப்பு.'}],
 notes:['New resource: Fractions worksheet','Maths mentor session available Saturday']});
module.exports=()=>{const d=seed();d.sup=[];d.applied=[];return d};
