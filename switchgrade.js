function getGrade(s1, s2, s3) {
  let avg = (s1 + s2 + s3) / 3;
  let grade;

  switch(true) {
    case (avg >= 90 && avg <= 100):
      grade = 'A';
      break;
    case (avg >= 80 && avg < 90):
      grade = 'B';
      break;
    case (avg >= 70 && avg < 80):
      grade = 'C';
      break;
    case (avg >= 60 && avg < 70):
      grade = 'D';
      break;
    case (avg >= 0 && avg < 60):
      grade = 'F';
      break;
    default:
      grade = 'Invalid marks';
  }

  return grade;
}

console.log(getGrade(78, 98, 56)); // B
