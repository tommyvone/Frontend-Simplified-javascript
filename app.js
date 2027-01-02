("========Practice Fizz Buzz================");
let textFB = "";
let number = 21;

function fizzBuzz(number) {
  for (let i = 1; i < number; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      textFB += i + " FizzBuzz" + "<br>";
    } else if (i % 3 === 0) {
      textFB += i + " Fizz" + "<br>";
    } else if (i % 5 === 0) {
      textFB += i + " Buzz" + "<br>";
    } else {
      textFB += i + "==========>" + "<br>";
    }
  }
  return textFB;
}

textFB += fizzBuzz(number);
textFB += document.getElementById("demo1").innerHTML = textFB;

("========CALC TIME FUNCTION================");

let textCT = "";
function calcTime(second) {
  let TimeinMenute = Math.floor(second / 60);
  let TimeinSecond = second % 60;

  if (TimeinMenute.toString().length === 1) {
    TimeinMenute = "0" + TimeinMenute;
  }
  if (TimeinSecond.toString().length === 1) {
    TimeinSecond = "0" + TimeinSecond;
  }

  return TimeinMenute + ":" + TimeinSecond;
}

textCT += calcTime(66);
textCT += document.getElementById("demo2").innerHTML = textCT;

("=======SHOW RATING FUNCTION==============");

let text = "";
function showRating(rating) {
  let ratings = "";
  for (let i = 0; i < Math.floor(rating); ++i) {
    ratings = ratings + "*";
    if (i !== Math.floor(rating) - 1) {
      ratings = ratings + "";
    }
  }
  if (!Number.isInteger(rating)) {
    ratings += '<span class="halfStar">*</span>';
  }
  return ratings;
}

text += showRating(4.5) + "<br>";
text += document.getElementById("demo3").innerHTML = text;
