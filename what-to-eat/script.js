// ========================================
// 1. 사용자가 선택한 조건
// ========================================

let selectedFood = "아무거나";
let selectedMood = "아무거나";
let selectedPrice = "any";

// 바로 전에 추천한 메뉴를 기억한다.
let lastMenu = "";


// ========================================
// 2. 음식 데이터
// ========================================

const menus = [

    // 한식
    { name: "김치찌개", food: "한식", mood: "매운", price: "low", cost: "9,000원" },
    { name: "순두부찌개", food: "한식", mood: "매운", price: "low", cost: "9,000원" },
    { name: "육개장", food: "한식", mood: "매운", price: "low", cost: "10,000원" },
    { name: "김치볶음밥", food: "한식", mood: "매운", price: "low", cost: "9,500원" },

    { name: "제육볶음", food: "한식", mood: "든든", price: "medium", cost: "12,000원" },
    { name: "불고기", food: "한식", mood: "든든", price: "medium", cost: "15,000원" },
    { name: "갈비탕", food: "한식", mood: "든든", price: "medium", cost: "15,000원" },

    { name: "비빔밥", food: "한식", mood: "가벼운", price: "low", cost: "9,000원" },
    { name: "잔치국수", food: "한식", mood: "가벼운", price: "low", cost: "8,000원" },

    { name: "삼겹살", food: "한식", mood: "술안주", price: "medium", cost: "16,000원" },
    { name: "닭발", food: "한식", mood: "술안주", price: "medium", cost: "15,000원" },
    { name: "해물파전", food: "한식", mood: "술안주", price: "medium", cost: "18,000원" },


    // 중식
    { name: "짜장면", food: "중식", mood: "든든", price: "low", cost: "8,000원" },
    { name: "볶음밥", food: "중식", mood: "든든", price: "low", cost: "9,000원" },
    { name: "잡채밥", food: "중식", mood: "든든", price: "low", cost: "10,000원" },

    { name: "짬뽕", food: "중식", mood: "매운", price: "low", cost: "10,000원" },
    { name: "마라탕", food: "중식", mood: "매운", price: "medium", cost: "13,000원" },
    { name: "마라샹궈", food: "중식", mood: "매운", price: "medium", cost: "18,000원" },

    { name: "딤섬", food: "중식", mood: "가벼운", price: "medium", cost: "15,000원" },
    { name: "완탕", food: "중식", mood: "가벼운", price: "low", cost: "9,000원" },

    { name: "양꼬치", food: "중식", mood: "술안주", price: "medium", cost: "18,000원" },
    { name: "깐풍기", food: "중식", mood: "술안주", price: "medium", cost: "18,000원" },


    // 일식
    { name: "라멘", food: "일식", mood: "든든", price: "medium", cost: "12,000원" },
    { name: "돈카츠", food: "일식", mood: "든든", price: "medium", cost: "13,000원" },
    { name: "규동", food: "일식", mood: "든든", price: "low", cost: "10,000원" },

    { name: "매운 라멘", food: "일식", mood: "매운", price: "medium", cost: "13,000원" },
    { name: "카라이 우동", food: "일식", mood: "매운", price: "medium", cost: "12,000원" },

    { name: "초밥", food: "일식", mood: "가벼운", price: "medium", cost: "18,000원" },
    { name: "소바", food: "일식", mood: "가벼운", price: "low", cost: "9,000원" },
    { name: "우동", food: "일식", mood: "가벼운", price: "low", cost: "9,000원" },

    { name: "가라아게", food: "일식", mood: "술안주", price: "low", cost: "9,000원" },
    { name: "타코야키", food: "일식", mood: "술안주", price: "low", cost: "8,000원" },
    { name: "야키토리", food: "일식", mood: "술안주", price: "medium", cost: "15,000원" },


    // 양식
    { name: "토마토 파스타", food: "양식", mood: "든든", price: "medium", cost: "15,000원" },
    { name: "크림 파스타", food: "양식", mood: "든든", price: "medium", cost: "16,000원" },
    { name: "리조또", food: "양식", mood: "든든", price: "medium", cost: "17,000원" },

    { name: "아라비아타", food: "양식", mood: "매운", price: "medium", cost: "15,000원" },
    { name: "매운 치킨 파스타", food: "양식", mood: "매운", price: "medium", cost: "17,000원" },

    { name: "샐러드", food: "양식", mood: "가벼운", price: "medium", cost: "12,000원" },
    { name: "샌드위치", food: "양식", mood: "가벼운", price: "low", cost: "9,000원" },
    { name: "브루스케타", food: "양식", mood: "가벼운", price: "low", cost: "10,000원" },

    { name: "페퍼로니 피자", food: "양식", mood: "술안주", price: "medium", cost: "19,000원" },
    { name: "치킨 윙", food: "양식", mood: "술안주", price: "medium", cost: "16,000원" },
    { name: "감자튀김", food: "양식", mood: "술안주", price: "low", cost: "8,000원" }

];


// ========================================
// 3. 선택 버튼 기능
// ========================================

function setupButtons(selector, type) {

    document.querySelectorAll(selector).forEach(function(button) {

        button.addEventListener("click", function() {

            // 같은 그룹의 선택 표시를 모두 제거
            document.querySelectorAll(selector).forEach(function(btn) {
                btn.classList.remove("selected");
            });

            // 지금 누른 버튼만 선택 표시
            button.classList.add("selected");

            // 선택한 값을 저장
            if (type === "food") {
                selectedFood = button.dataset.food;
            }

            if (type === "mood") {
                selectedMood = button.dataset.mood;
            }

            if (type === "price") {
                selectedPrice = button.dataset.price;
            }
        });
    });
}


setupButtons(".food-btn", "food");
setupButtons(".mood-btn", "mood");
setupButtons(".price-btn", "price");


// ========================================
// 4. 메뉴 추천 기능
// ========================================

function recommendMenu() {

    // 사용자가 선택한 조건과 맞는 음식만 찾는다.
    let filteredMenus = menus.filter(function(menu) {

        const foodMatch =
            selectedFood === "아무거나" ||
            menu.food === selectedFood;

        const moodMatch =
            selectedMood === "아무거나" ||
            menu.mood === selectedMood;

        const priceMatch =
            selectedPrice === "any" ||
            menu.price === selectedPrice;

        return foodMatch && moodMatch && priceMatch;
    });


    // 조건에 맞는 음식이 하나도 없을 경우
    if (filteredMenus.length === 0) {

        document.getElementById("menu-name").textContent =
            "조건에 맞는 메뉴가 없어요 😅";

        document.getElementById("menu-info").textContent =
            "다른 조건을 선택해보세요.";

        return;
    }


    // 가능한 메뉴가 2개 이상이면
    // 바로 전에 나온 메뉴를 후보에서 제외한다.
    if (filteredMenus.length > 1) {

        filteredMenus = filteredMenus.filter(function(menu) {
            return menu.name !== lastMenu;
        });
    }


    // 남은 후보 중 랜덤으로 하나 선택
    const randomNumber =
        Math.floor(Math.random() * filteredMenus.length);

    const menu = filteredMenus[randomNumber];


    // 이번 추천 메뉴를 기억
    lastMenu = menu.name;

    // 음식 종류에 따라 이미지 변경
const foodImage = document.getElementById("food-image");

if (menu.food === "한식") {
    foodImage.src = "images/korean_food.png";
}

if (menu.food === "중식") {
    foodImage.src = "images/chinese_food.png";
}

if (menu.food === "일식") {
    foodImage.src = "images/japanese_food.png";
}

if (menu.food === "양식") {
    foodImage.src = "images/western_food.png";
}


    // 화면에 결과 표시
    document.getElementById("menu-name").textContent =
        menu.name;

    document.getElementById("menu-info").textContent =
        menu.food + " · " +
        menu.mood + " · 예상 가격 " +
        menu.cost;
}


// ========================================
// 5. 추천 버튼 연결
// ========================================

document
    .getElementById("recommend-btn")
    .addEventListener("click", recommendMenu);

document
    .getElementById("again-btn")
    .addEventListener("click", recommendMenu);