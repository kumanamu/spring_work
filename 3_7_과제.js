const girlGroup = {
 "아이브" : {
  members : ['장원영', '안유진', '이서'],
count : 5,
 },
  "에스파" : {
  members : ['카리나', '윈터', '지젤', '닝닝'],
count : 4,
 },  
 
 "캐플러" : {
  members : ['최유진', '샤오팅', '마시로'],
count : 9,
 }
};


const aespa = girlGroup["에스파"];
console.log("에스파 팀원:", girlGroup["에스파"].members.join(", "));
console.log("에스파 인원수:", girlGroup["에스파"].count);