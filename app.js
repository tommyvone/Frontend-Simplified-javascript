"=======SHOW RATING FUNCTION==============";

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
text += showRating(4) + "<br>";
text += document.getElementById("demo1").innerHTML = text;

("========CALC TIME FUNCTION================");

let texts = "";

function calcTime(second) {
  let timeinMinute = Math.floor(second / 60);
  let timeinSceond = second % 60;
  if (timeinMinute.toString.length === 1) {
    timeinMinute = "0" + timeinMinute;
  }
  if (timeinSceond.toString.length === 1) {
    timeinSceond = "0" + timeinSceond;
  }
  return timeinMinute + ":" + timeinSceond;
}

texts += calcTime(66);
texts += document.getElementById("demo2").innerHTML = texts;

("========Practice Fizz Buzz================");
let textFB = "";

for (let i = 1; i <= 21; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    textFB += i + " FizzBuzz" + "<br>";
  } else if (i % 3 === 0) {
    textFB += i + " Fizz" + "<br>";
  } else if (i % 5 === 0) {
    textFB += i + " Buzz" + "<br>";
  } else {
    textFB += i + " =========>" + "<br>";
  }
}
 textFB += document.getElementById("demo3").innerHTML = textFB;