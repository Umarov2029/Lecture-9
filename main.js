//task I

// function SumArr(m) {
//   let sum = 0;
//   for (let i = 0; i < m.length; i++) {
//     if (m[i] > 0) {
//       sum += m[i];
//     }
//   }
//   return sum;
// }
// console.log(SumArr([1,2,3,4,5,6,7,8,9]));

//task II

// function max(m) {
//     if (m.length == 0) {return null;}
//     let max = m[0]
//     for (let i = 1; i < m.length; i++) {
//       if (m[i] > max) { 
//         max = m[i];
//       }
//     }
//     return max;
// }
// console.log(max([1,2,3,4,5,6,7,8,9]));

//task III

// function evan(m) {
//   let cnt = 0;

//   for (let i = 0; i < m.length; i++) {
//     if (m[i] % 2 === 0) {
//       cnt++;
//     }
//   }

//   return cnt;
// }
// console.log(evan([1,2,3,4,5,6,7,8,9,8,7,6,5,4,3,2,1]));

//task IV

// function add(m, a) {
//   for (let i = 0; i < m.length; i++) {
//     if (m[i] === a) {
//       return true;
//     }
//   }
//   return false;
// }
// console.log(add([1,2,3,4,5,6,7,8,9],7));

//task V

// function MionaiArifmetiki(m) {
//   let sum = 0;
//   let cnt = 0;
//   for (let i = 0; i < m.length; i++) {
//     if (m[i] > 0) {
//       sum += m[i];
//       cnt++;
//     }
//   }
//   let HisobiMiona = sum / cnt;
//   return HisobiMiona;
// }
// console.log(MionaiArifmetiki([1,2,3,4,5]));