let step = 0;

let user = {
  gender: "",
  scent: ""
};

function render() {

  let q = document.getElementById("question");
  let c = document.getElementById("choices");

  if (step === 0) {
    q.innerText = "성별을 선택해줘";

    c.innerHTML = `
      <button onclick="chooseGender('male')">남자</button>
      <button onclick="chooseGender('female')">여자</button>
    `;
  }

  else if (step === 1) {
    q.innerText = "좋아하는 향을 선택해줘";

    c.innerHTML = `
      <button onclick="chooseScent('musky')">머스크</button>
      <button onclick="chooseScent('floral')">플로럴</button>
      <button onclick="chooseScent('fruity')">프루티</button>
      <button onclick="chooseScent('woody')">우디</button>
      <button onclick="chooseScent('citrus')">시트러스</button>
      <button onclick="chooseScent('spicy')">스파이시</button>
    `;
  }

  else {
    showResult();
  }
}

function chooseGender(g) {
  user.gender = g;
  step = 1;
  render();
}

function chooseScent(s) {
  user.scent = s;
  step = 2;
  render();
}

function showResult() {

  let result = "";

  if (user.gender === "male" && user.scent === "musky") {
    result = " 🥼 르라보 어나더13 추천!";
  }
  else if (user.gender === "female" && user.scent === "musky") {
    result = "🌙 퍼퓸드 말리 발라야 추천!";
  }

  else if (user.gender === "male" && user.scent === "floral") {
    result = "🌸 딥디크 롬브르단로 추천!";
  }
  else if (user.gender === "female" && user.scent === "floral") {
    result = "💐 조르지오 아르마니 피브완 수저우 추천!";
  }

  else if (user.gender === "male" && user.scent === "fruity") {
    result = "🥭 킬리안 문라이트 헤븐 추천!";
  }
  else if (user .gender === "female" && user.scent === "fruity") {
    result = "🍑 킬리안 플라워 오브 이모탈리틱 추천!";
  }
  else if (user.gender === "male" && user.scent === "woody") {
    result = "🌲 톰포드 오드우드 추천!";
  } 
  else if (user.gender === "female" && user.scent === "woody") {
    result = "🌳 딥디크 오르페옹 추천!";
  }
    else if (user.gender === "male" && user.scent === "citrus") {
    result = "🍋 아쿠아 디 파르마 미르토 디 파나레아!";
  } 
  else if (user.gender === "female" && user.scent === "citrus") {
    result = "🍊 딥디크 오데썽 추천!";
  } 
  else if (user.gender === "male" && user.scent === "spicy") {
    result = "🍾 킬리안 엔젤스쉐어 추천!";
  } 
  else if (user.gender === "female" && user.scent === "spicy") {
    result = "🌶️ 입생로랑 리브르 르 퍼퓸 추천!";
  }
  document.getElementById("question").innerText = "결과";
  document.getElementById("choices").innerHTML = "";
  document.getElementById("result").innerText = result;
}

render();