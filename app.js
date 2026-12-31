"========================================================= SHOW RATING FUNCTION======================================"
let text = "";
function showRating(rating) {
  let ratings = "";
  for (let i = 0; i < Math.floor(rating); ++i) {
    ratings = ratings + "*";
    if (i !== Math.floor(rating) - 1) {
      ratings = ratings + "";
    }
  }
  if(!Number.isInteger(rating)){
    ratings += '<span class="halfStar">*</span>';
  }
  return ratings;
}

text += showRating(4.5) + "<br>";
text += showRating(4)
text += document.getElementById("demo").innerHTML = text;

 "=========================================================CALC TIME FUNCTION======================================"