/**
 * QGIS 익스프레스 퀴즈 데이터
 * QGIS 표현식(Expression) 가이드 (p26~35) 기반
 */
const QUIZ_DATA = [
    {
        title: "QGIS 표현식 기초: 필드와 변수",
        description: "필드 이름, 문자열, 시스템 변수 등의 올바른 참조 방법을 학습합니다.",
        questions: [
            {
                question: "QGIS 표현식에서 '필드 이름'을 참조할 때 사용하는 올바른 기호는 무엇인가요?",
                options: ["달러 기호 ($)", "작은따옴표 (' ')", "큰따옴표 (\" \")", "대괄호 ([ ])"],
                answer: 2, // 0-indexed: "큰따옴표 (" ")
                hint: "코드 작성 시 '변수' 역할을 하는 필드 이름과 일반 '글자(문자열)'를 구분하는 규칙을 생각해보세요.",
                explanation: "QGIS 표현식에서 필드 이름은 큰따옴표(\"field_name\")로 감싸고, 문자열 리터럴은 작은따옴표('text')를 사용합니다. $ 기호는 $area, $id 와 같은 내장 변수/함수에 사용됩니다."
            },
            {
                question: "시스템 변수($)와 달리, 프로젝트나 레이어 수준에서 정의된 변수를 참조할 때 쓰는 기호는?",
                options: ["%", "@", "$", "&"],
                answer: 1, // "@"
                hint: "이메일 주소에서 흔히 사용하는 '골뱅이' 기호입니다.",
                explanation: "사용자 정의 변수, 프로젝트 변수, 레이어 변수 등은 @ 기호를 접두사로 사용하여 호출합니다 (예: @project_path, @layer_name)."
            },
            {
                question: "현재 피처의 '기하학적 정보(Geometry)' 자체를 참조하는 변수는 무엇인가요?",
                options: ["$id", "@layer_geometry", "$area", "$geometry"],
                answer: 3, // "$geometry"
                hint: "공간 함수(buffer, intersects 등)의 첫 번째 인자로 가장 많이 쓰이는 변수입니다.",
                explanation: "$geometry는 현재 피처의 지오메트리 객체를 반환합니다. 이를 통해 면적($area)이나 길이($length)를 계산하거나 다른 공간 연산의 입력값으로 사용합니다."
            }
        ]
    },
    {
        title: "문자열 및 데이터 처리 함수",
        description: "문자열 결합, 공백 제거, NULL 처리 등 데이터 정제 함수를 다룹니다.",
        questions: [
            {
                question: "두 개의 문자열 필드나 텍스트를 하나로 합칠 때 사용하는 연산자는 무엇인가요?",
                options: ["+", "concat()", "||", "&&"],
                answer: 2, // "||"
                hint: "키보드에서 Enter 키 근처에 있는 수직선 기호를 두 번 사용합니다.",
                explanation: "QGIS에서는 '||' 연산자를 사용하여 문자열을 결합합니다. 'A' || 'B' 는 'AB'가 됩니다. concat() 함수도 동일한 기능을 수행하지만 연산자로는 ||가 널리 쓰입니다."
            },
            {
                question: "문자열 데이터의 앞뒤에 포함된 불필요한 공백을 제거하는 함수는?",
                options: ["clean()", "replace()", "trim()", "substr()"],
                answer: 2, // "trim()"
                hint: "다듬다, 잘라내다라는 뜻을 가진 영단어 함수입니다.",
                explanation: "trim() 함수는 문자열의 시작과 끝 부분에 있는 공백을 제거합니다. 왼쪽 공백만 제거하려면 ltrim(), 오른쪽은 rtrim()을 사용합니다."
            },
            {
                question: "목록에서 첫 번째로 NULL이 아닌 값을 반환하여 결측치를 처리할 때 유용한 함수는?",
                options: ["is_null()", "coalesce()", "CASE", "ifnull()"],
                answer: 1, // "coalesce()"
                hint: "데이터 통합 시 '비어있지 않은 값'을 순차적으로 찾는 함수를 떠올려보세요.",
                explanation: "coalesce(val1, val2, ...) 함수는 인자들 중 NULL이 아닌 첫 번째 값을 반환합니다. 여러 필드 중 유효한 데이터를 골라낼 때 매우 강력합니다."
            }
        ]
    },
    {
        title: "공간 분석 및 조건문",
        description: "면적 계산, 공간 관계 확인, 다중 조건 처리 등을 학습합니다.",
        questions: [
            {
                question: "다각형 레이어에서 면적(Area)을 계산할 때 주의해야 할 점으로 가장 옳은 것은?",
                options: [
                    "결과값은 항상 정수(Integer)로 반환된다.",
                    "선(Line) 레이어에서도 면적 계산이 가능하다.",
                    "레이어의 좌표계(CRS) 단위에 따라 결과값이 달라질 수 있다.",
                    "항상 평면 좌표계 단위로만 계산된다."
                ],
                answer: 2,
                hint: "지도학에서 단위(Unit)의 중요성을 생각해보세요.",
                explanation: "$area 함수는 프로젝트의 타원체(Ellipsoid) 설정 및 레이어의 좌표계 단위에 따라 제곱미터, 제곱킬로미터 등으로 결과가 달라집니다. 정확한 계산을 위해 투영 좌표계(PCS) 사용이 권장됩니다."
            },
            {
                question: "복잡한 다중 조건에 따라 값을 분류할 때 가장 가독성이 좋은 구문은?",
                options: ["CASE 문", "aggregate()", "AND / OR 연산자", "중첩된 if() 함수"],
                answer: 0, // "CASE 문"
                hint: "SQL에서 조건을 나열할 때 쓰는 표준 구문과 동일합니다.",
                explanation: "CASE WHEN [조건] THEN [결과] ... ELSE [기본값] END 구문은 여러 조건을 순차적으로 검사할 때 if() 함수를 여러 번 중첩하는 것보다 훨씬 읽기 쉽습니다."
            },
            {
                question: "데이터 품질 검사 중, 기하학적 구조가 올바른지(Self-intersection 등) 확인하는 함수는?",
                options: ["num_points()", "is_null()", "geometry_type()", "is_valid()"],
                answer: 3, // "is_valid()"
                hint: "'유효한'라는 뜻의 영단어를 함수로 사용합니다.",
                explanation: "is_valid($geometry) 함수는 지오메트리가 OGC 표준에 따라 유효한지 확인합니다. 교차된 폴리곤(Self-intersection) 등의 오류를 찾아내는 데 필수적입니다."
            },
            {
                question: "공간 분석 중, 두 도형이 서로 '겹치거나 교차'하는지 여부를 확인하는 함수는?",
                options: ["within()", "distance()", "intersects()", "buffer()"],
                answer: 2, // "intersects()"
                hint: "'교차하다' 또는 '가로지르다'라는 의미를 가진 공간 관계 함수입니다.",
                explanation: "intersects(geometry1, geometry2) 함수는 두 객체가 최소한 한 점이라도 공유하면 참(True)을 반환합니다."
            }
        ]
    }
];
