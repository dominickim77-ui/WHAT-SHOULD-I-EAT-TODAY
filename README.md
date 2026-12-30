# 🍽️ 오늘 뭐 먹지?

**WHAT SHOULD I EAT TODAY? — Vibe Coding Meal Picker**

> I built this site to answer a question I ask every day: what should I eat? I used ChatGPT to plan and refine the code and Gemini to create the food images. JavaScript filters 44 sample dishes by cuisine, mood and budget, then picks one at random.

**[Live Demo / 웹사이트 바로가기](https://20260923-omega.vercel.app/)**

| 구분 / Scope | 내용 / Details |
|---|---|
| 프로젝트 유형 | Single-page static learning project |
| 메뉴 데이터 | 44개 — 한식 12 · 중식 10 · 일식 11 · 양식 11 |
| 사용자 입력 | 음식 종류 · 기분 · 예산 |
| 추천 방식 | 조건 교집합 + 무작위 선택 + 직전 메뉴 중복 방지 (후보가 여러 개일 때) |
| 기술 | HTML · CSS · JavaScript |
| 배포 | Vercel · [GitHub Pages](https://dominickim77-ui.github.io/WHAT-SHOULD-I-EAT-TODAY/) |
| 제작일 | 2026.09.23 |


**한식이 먹고 싶고, 매운 음식이 당기는 날에 만 원으로 무엇을 먹을 수 있을까요?**

한식, 매운 음식, 10,000원 이하를 선택하면 김치찌개, 순두부찌개, 육개장, 김치볶음밥이 후보로 남습니다. 이 중 한 가지를 무작위로 추천합니다. ‘다른 메뉴 추천’을 누르면 직전 메뉴를 제외한 세 가지 중에서 고릅니다. 가격은 실습용 예시입니다.

## 📌 주요 기능

- 한식 / 중식 / 일식 / 양식 선택
- 매운 음식 / 든든한 음식 / 가벼운 음식 / 술안주 선택
- 가격대 선택
- 선택한 조건에 맞는 메뉴 무작위 추천
- "다른 메뉴 추천" 기능
- 음식 종류에 따라 이미지 자동 변경
- PC와 작은 화면에 대응하는 반응형 디자인 (CSS 미디어 쿼리 기준)

## 🛠 사용 기술

- HTML
- CSS
- JavaScript

## 🤖 AI 활용과 제작 경험

매일 반복하는 메뉴 고민을 웹페이지로 만들어 보고 싶었습니다. ChatGPT에 원하는 동작을 설명하고, 화면에서 직접 버튼을 눌러 보며 HTML, CSS, JavaScript 코드를 다듬었습니다. Gemini로는 한식·중식·일식·양식을 대표하는 이미지 네 장을 만들었습니다.

추천은 [JavaScript 코드](script.js)가 담당합니다. 음식 종류와 기분, 예산을 모두 만족하는 메뉴를 찾고, 후보가 두 개 이상이면 직전 메뉴를 제외합니다.

바이브 코딩을 배우며 가장 기억에 남은 순간은 제가 상상하던 기능이 실제로 작동했을 때입니다. 아이디어를 말로 설명하고 결과를 확인하며 조금씩 고쳐 나가면, 막연히 어렵다고 생각했던 웹서비스도 직접 만들 수 있다는 자신감을 얻었습니다.

## 시스템 구조 / Architecture

```mermaid
flowchart LR
    A["index.html: input buttons and result"] --> B["script.js: selected conditions"]
    C["In-memory menu dataset"] --> D["Filter all three conditions"]
    B --> D
    D --> E["Random selection and previous-menu check"]
    E --> F["Result name and sample price"]
    G["5 local images"] --> H["Cuisine image and background"]
    E --> H
    I["style.css: layout and media queries"] --> A
```

| 파일 / File | 역할 / Role |
|---|---|
| `index.html` | 입력 선택 버튼 3개 그룹, 추천 및 다시 추천 버튼, 결과 표시 |
| `style.css` | 카드, 배경 이미지, 버튼 선택 상태, 반응형 레이아웃 |
| `script.js` | 44개 메뉴, 상태 관리, 필터링, 랜덤 추천, 화면 갱신 |
| `images/` | 한식·중식·일식·양식 이미지와 식당 배경 (5개 파일) |

The application runs in the browser. It uses a fixed JavaScript array, not a server-side database, restaurant service, or external AI API. AI was used during development and image creation, according to the original project description; the recommendation logic itself is rule-based.

## 데이터 모델 / Logical data model

```mermaid
flowchart TD
    A["Menu catalogue: 44 records"] --> B["Menu record"]
    B --> C["name: string"]
    B --> D["food: cuisine"]
    B --> E["mood: preferred style"]
    B --> F["price: low or medium"]
    B --> G["cost: sample price string"]
    D --> H["Cuisine image mapping"]
```

실제 DB 테이블이나 ERD가 아니라 JavaScript 배열의 논리 데이터 구조다.

| Field | Description |
|---|---|
| name | Menu display name |
| food | 한식 / 중식 / 일식 / 양식 |
| mood | 매운 / 든든 / 가벼운 / 술안주 |
| price | low (10,000원 이하) / medium (10,000원 초과~20,000원 이하) |
| cost | Saved sample price displayed in the result |

All prices are hard-coded examples from the learning project; they are not current restaurant quotes or verified local market prices. The app does not check ingredients, dietary needs, allergies or nutrition.

## 추천 흐름 / User flow

```mermaid
flowchart TD
    A["Open app"] --> B["Choose cuisine, mood and budget"]
    B --> C["Click Recommend"]
    C --> D["Filter menu catalogue"]
    D --> E{"Any matches?"}
    E -- No --> F["Show no matching menu message"]
    F --> B
    E -- Yes --> G{"More than one candidate?"}
    G -- Yes --> H["Exclude immediately previous menu if present"]
    G -- No --> I["Keep sole candidate"]
    H --> J["Random pick"]
    I --> J
    J --> K["Show menu, sample price and cuisine image"]
    K --> L["Click Another Menu"]
    L --> D
```

Defaults are 아무거나 / 아무거나 / 가격 상관없음. The no-match branch changes the text but currently does not clear the previous image; see the improvement backlog.

## 화면 구성 / UI wireframe

Conceptual layout based on the existing site, not an exact screenshot.

```text
+----------------------------------------------------------------+
|                         오늘 뭐 먹지?                            |
|               몇 가지만 선택하면 메뉴를 추천합니다                  |
+----------------------------------------------------------------+
|  FOOD TYPE          | MOOD                | BUDGET              |
|  한식 중식 일식 양식  | 매운 든든 가벼운     | 10,000원 이하        |
|  아무거나            | 술안주 아무거나      | 10,000~20,000원     |
|                     |                     | 가격 상관없음        |
+----------------------------------------------------------------+
|                     [ 오늘의 메뉴 추천! ]                       |
+----------------------------------------------------------------+
|                         Cuisine image                          |
|                         TODAY'S PICK                           |
|                         Menu + price                           |
|                     [ 다른 메뉴 추천 ]                         |
+----------------------------------------------------------------+
```

For narrow viewports, CSS changes the three-column option grid to a vertical layout at 800px and choice buttons to full width at 600px. Existing responsive rules are documented, not a claim that every mobile device was visually tested.

## 로컬 실행 / Run locally

```bash
git clone https://github.com/dominickim77-ui/WHAT-SHOULD-I-EAT-TODAY.git
cd WHAT-SHOULD-I-EAT-TODAY
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000). On Windows use `py -3` if needed. Ctrl+C stops the server. No build step, external packages or API key are required.

## 검증 기록 / Verification — 2026-12-20

Original source baseline: [1b11739](https://github.com/dominickim77-ui/WHAT-SHOULD-I-EAT-TODAY/commit/1b1173900661ec63d897f31fdf8642054c1ceb37).

| Verification | Result |
|---|---|
| JavaScript syntax | Passed (`node --check script.js`) |
| Menu records and unique names | 44/44 |
| Category, mood, price tiers and mapped image paths | Passed |
| All input combinations (5 cuisine × 5 mood × 3 budget) | 75/75 checked: 66 with matches, 9 without |
| Another Menu with multiple candidates | 58/58 combinations avoided the immediate previous pick |
| Single-candidate combinations | 8/8 returned the sole available candidate |
| Live Vercel file checks | 8/8 HTTP 200 and SHA-256 matched the repository (HTML, CSS, JS, five PNGs) |
| Live browser interaction | Korean + spicy + low-budget recommendation and Another Menu verified |
| No-match handling | Text correct; stale previous image reproduced in simulated and live browser checks |

The 75-case check used Node.js 24.21.0 with simulated DOM clicks and a controlled random value; actual browser interaction was tested separately for a representative matching and non-matching case. This is not a statistical randomness test, exhaustive browser/device visual review, or validation of real-world menu prices. No source files or menu entries were altered during documentation.

## 추천 조건 재검증 · 2026-12-30

[입력 버튼](index.html)과 [메뉴 데이터](script.js)를 대조했습니다. 메뉴 44개의 이름은 모두 달랐습니다.

| 입력 조합 | 조합 수 | 추천 동작 |
|---|---:|---|
| 후보 2개 이상 | 58 | 직전 메뉴를 제외하고 추천 |
| 후보 1개 | 8 | 같은 메뉴를 다시 추천할 수 있음 |
| 후보 없음 | 9 | 조건 변경 안내 |
| 합계 | 75 | 음식 종류 5개 × 기분 5개 × 예산 3개 |

Vercel과 GitHub Pages에서 위의 한식 예시를 실행했습니다. 두 사이트 모두 재추천을 누르면 다른 메뉴가 나왔습니다. 음식 종류만 일식으로 바꾸면 조건 변경 안내가 나왔지만 이전 한식 이미지가 남았습니다. [오류 재현 기록 #3](https://github.com/dominickim77-ui/WHAT-SHOULD-I-EAT-TODAY/issues/3)에 확인 절차를 정리했습니다.

75개 조합은 데이터로 계산했고, 브라우저에서는 위 사례를 직접 확인했습니다.

## 개선 후보 / Improvement backlog

- Clear the previous result image when no menu matches.
- Clarify the medium budget label: the implementation treats 10,000원 as low.
- Improve accessible selected states, screen-reader status messages, per-cuisine image descriptions and keyboard focus.
- Consolidate duplicate CSS rules and optimize large local image files if desired.
- Expand the menu dataset only after deciding how to track real price sources and dietary/allergy limitations.
- Add repeatable regression tests, mobile visual checks and a release after fixes are reviewed.

The project is maintained as a learning snapshot. The repository was renamed from `20260923_--` to `WHAT-SHOULD-I-EAT-TODAY` on 2026-12-20. The original Vercel live-demo URL remains unchanged; no new project-wide software license is asserted by this README.
