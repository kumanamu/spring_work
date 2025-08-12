/*
*****백틱(`): 여러줄에 걸쳐서 출력
* 백틱 내에서 변수명의 사용은 ${변수명}으로 한다.

*/

const mycode = '내가만든 \t \\케익';
console.log(mycode);
//문자열 안에 작은 따옴표와 큰따옴표 처리
const ive = "'아이브' 장원영"
console.log(ive);

//template literal에서 백틱과 변수사용하기
const gorupName = '아이브';

console.log(gorupName + ' 장원영' );
console.log(`내가 좋아하는
  컵케익은 ${gorupName} 이고,
  좋아하는 아이돌은 카리나입니다. `)
