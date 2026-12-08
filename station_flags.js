/* 원본 대상리스트 충전속도kW 기준. slow=완속만, fast=급속만, mixed=급속+완속 */
const STATION_FLAGS = {
  "DB광주사옥": {
    "speed": "slow"
  },
  "HB한빛": {
    "speed": "slow"
  },
  "HD현대인프라코어 군산공장": {
    "speed": "slow"
  },
  "HL만도 익산": {
    "speed": "slow"
  },
  "HS포레": {
    "speed": "slow"
  },
  "KT&G 대전본사": {
    "speed": "slow"
  },
  "KT&G 중앙연구소": {
    "speed": "slow"
  },
  "LG생활건강청주공장": {
    "speed": "slow"
  },
  "LG화학 봉명1단지": {
    "speed": "slow"
  },
  "LG화학 봉명2단지": {
    "speed": "slow"
  },
  "LG화학 익산공장": {
    "speed": "slow"
  },
  "LG화학 청주공장": {
    "speed": "slow"
  },
  "LX하우시스 청주공장": {
    "speed": "slow"
  },
  "NH투자증권 광주WM센터": {
    "speed": "slow"
  },
  "가경자이아파트": {
    "speed": "slow"
  },
  "가경주공3단지아파트": {
    "speed": "slow"
  },
  "가경푸르지오아파트": {
    "speed": "slow"
  },
  "가나무인텔": {
    "speed": "slow"
  },
  "가락마을7단지": {
    "speed": "slow"
  },
  "가야블루빌오피스텔": {
    "speed": "slow"
  },
  "갈릴리수양관 믿음관": {
    "speed": "slow"
  },
  "강진군농업기술센터": {
    "speed": "slow"
  },
  "강진이에스아뜨리움": {
    "speed": "slow"
  },
  "계룡건설 본사": {
    "fastZones": [
      "B1주차장 104번 기둥옆"
    ],
    "speed": "mixed"
  },
  "고운하이플러스": {
    "speed": "slow"
  },
  "고흥녹동주공아파트": {
    "speed": "slow"
  },
  "공주금강빌라": {
    "speed": "slow"
  },
  "공주대웅맨션": {
    "speed": "slow"
  },
  "공주새뜸현대아파트": {
    "speed": "slow"
  },
  "광명1차아파트": {
    "speed": "slow"
  },
  "광신프로그레스아파트": {
    "speed": "slow"
  },
  "광양KBH효성아파트": {
    "speed": "slow"
  },
  "광양센트럴자이": {
    "speed": "slow"
  },
  "광양칠성아파트3단지": {
    "speed": "slow"
  },
  "광주문흥상록아파트": {
    "speed": "slow"
  },
  "광주서광빌딩": {
    "speed": "slow"
  },
  "광주송정역 모아엘가": {
    "speed": "slow"
  },
  "광주어등산대방노블랜드": {
    "speed": "slow"
  },
  "광주어등산한양수자인테라스": {
    "speed": "slow"
  },
  "광주은광교회": {
    "speed": "slow"
  },
  "광혜원목화2차아파트": {
    "speed": "slow"
  },
  "괴산두진백로아파트": {
    "speed": "slow"
  },
  "구성휴먼시아아파트": {
    "speed": "slow"
  },
  "국립공주병원": {
    "speed": "slow"
  },
  "국립종자원충북지원": {
    "speed": "slow"
  },
  "국제미소래1차": {
    "speed": "slow"
  },
  "국제미소래2차": {
    "speed": "slow"
  },
  "국현빌": {
    "speed": "slow"
  },
  "군산나운세경아파트": {
    "speed": "slow"
  },
  "군산대광로제비앙": {
    "speed": "slow"
  },
  "군산디오션시티푸르지오": {
    "speed": "slow"
  },
  "군산미장2차아이파크": {
    "speed": "slow"
  },
  "군산신흥무지개타운": {
    "speed": "slow"
  },
  "군산하나리움시티1차": {
    "speed": "slow"
  },
  "귀인그린파크아파트": {
    "speed": "slow"
  },
  "그란호텔": {
    "speed": "slow"
  },
  "그린카 전주": {
    "speed": "slow"
  },
  "근로복지공단인재개발원": {
    "speed": "slow"
  },
  "근형퍼스트빌": {
    "speed": "slow"
  },
  "근화그린1차아파트": {
    "speed": "slow"
  },
  "근화블루빌": {
    "speed": "slow"
  },
  "금당우미2차": {
    "speed": "slow"
  },
  "금당중흥파크맨션1차": {
    "speed": "slow"
  },
  "금호HT 광주공장": {
    "speed": "slow"
  },
  "금호HT 장성공장": {
    "speed": "slow"
  },
  "금호쌍용": {
    "speed": "slow"
  },
  "금호타이어 주식회사": {
    "speed": "slow"
  },
  "기아 논산지점": {
    "speed": "slow"
  },
  "기아 백제대리점": {
    "speed": "slow"
  },
  "기아 익산지점": {
    "speed": "slow"
  },
  "기아 청해대리점": {
    "speed": "slow"
  },
  "기아서비스센터 제주공항점": {
    "speed": "slow"
  },
  "김제서울종합물류": {
    "speed": "slow"
  },
  "김제신풍현대아파트": {
    "speed": "slow"
  },
  "김제하동오투그란데아파트": {
    "speed": "slow"
  },
  "나운26센터": {
    "speed": "slow"
  },
  "나이스펠리스13차아파트": {
    "speed": "slow"
  },
  "나주양우내안애리버시티1차": {
    "speed": "slow"
  },
  "남양대명서신타운": {
    "speed": "slow"
  },
  "남장천년나무4단지": {
    "speed": "slow"
  },
  "남장휴먼시아3단지": {
    "speed": "slow"
  },
  "내포드림월드주식회사": {
    "speed": "slow"
  },
  "내포제나우스": {
    "speed": "slow"
  },
  "네패스라웨": {
    "speed": "slow"
  },
  "노은3지구네이쳐뷰": {
    "speed": "slow"
  },
  "노은리슈빌3": {
    "speed": "slow"
  },
  "노은한화꿈에그린2단지": {
    "speed": "slow"
  },
  "논산놀뫼타운": {
    "speed": "slow"
  },
  "농협사료 전남지사": {
    "speed": "slow"
  },
  "농협사료 충청지사": {
    "speed": "slow"
  },
  "농협사료군산바이오": {
    "speed": "slow"
  },
  "농협사료전북지사": {
    "speed": "slow"
  },
  "다사랑아파트": {
    "speed": "slow"
  },
  "다온애드": {
    "speed": "slow"
  },
  "당진대덕마을5단지아파트": {
    "speed": "slow"
  },
  "당진세안아파트": {
    "speed": "slow"
  },
  "당진수웅누리아파트": {
    "speed": "slow"
  },
  "당진아이파크": {
    "speed": "slow"
  },
  "당진아이파크아파트": {
    "speed": "slow"
  },
  "당진아이파크아파트(후속)": {
    "speed": "slow"
  },
  "당진우강송산LH행복주택": {
    "speed": "slow"
  },
  "당진종합병원": {
    "speed": "slow"
  },
  "당진중흥S클래스파크힐": {
    "speed": "slow"
  },
  "당진해링턴플레이스에듀타운": {
    "speed": "slow"
  },
  "당진현대그린파워": {
    "speed": "slow"
  },
  "대덕대학교": {
    "speed": "slow"
  },
  "대덕소프트웨어마이스터고": {
    "speed": "slow"
  },
  "대덕테크노밸리11단지": {
    "speed": "slow"
  },
  "대덕테크노밸리12단지": {
    "speed": "slow"
  },
  "대덕테크노밸리2단지": {
    "speed": "slow"
  },
  "대덕테크노밸리3단지": {
    "speed": "slow"
  },
  "대덕테크노밸리6단지": {
    "speed": "slow"
  },
  "대덕테크노밸리푸르지오하임1단지": {
    "speed": "slow"
  },
  "대덕테크노밸리푸르지오하임2단지": {
    "speed": "slow"
  },
  "대덕테크노시티빌딩": {
    "speed": "slow"
  },
  "대덕프라자": {
    "speed": "slow"
  },
  "대림아파트": {
    "speed": "slow"
  },
  "대성기업": {
    "speed": "slow"
  },
  "대성진달래아파트": {
    "speed": "slow"
  },
  "대송베스트빌": {
    "speed": "slow"
  },
  "대우이안아파트": {
    "speed": "slow"
  },
  "대전노은해랑숲마을5단지": {
    "speed": "slow"
  },
  "대전다온숲3단지아파트": {
    "speed": "slow"
  },
  "대전대우새여울아파트": {
    "speed": "slow"
  },
  "대전동기포에버아파트": {
    "speed": "slow"
  },
  "대전문화1": {
    "speed": "slow"
  },
  "대전선호아파트": {
    "speed": "slow"
  },
  "대전어진마을아파트": {
    "speed": "slow"
  },
  "대전열매2단지한라비발디": {
    "speed": "slow"
  },
  "대전오량마을마루미아파트": {
    "speed": "slow"
  },
  "대전원신흥중학교": {
    "speed": "slow"
  },
  "대전주식회사진합": {
    "speed": "slow"
  },
  "대전주은반석": {
    "speed": "slow"
  },
  "대전하나로아파트": {
    "speed": "slow"
  },
  "대전하늘채스카이앤2차": {
    "speed": "slow"
  },
  "대전하늘채스카이앤2차(급속)": {
    "fastZones": [
      "주차장"
    ],
    "speed": "fast"
  },
  "대전화병원": {
    "speed": "slow"
  },
  "대창율량4차아파트": {
    "speed": "slow"
  },
  "대한건설협회 전북": {
    "speed": "slow"
  },
  "대한적십자사 광주전남혈액원": {
    "speed": "slow"
  },
  "대한적십자사 광주전라지사": {
    "speed": "slow"
  },
  "대한적십자사 전북지사": {
    "speed": "slow"
  },
  "대한적십자사 충북지사": {
    "speed": "slow"
  },
  "대흥백운스카이1차": {
    "speed": "slow"
  },
  "대흥현대2차아파트": {
    "speed": "slow"
  },
  "더샵디오션시티": {
    "speed": "slow"
  },
  "더선요양병원": {
    "speed": "slow"
  },
  "덕산아파트": {
    "speed": "slow"
  },
  "덕암현대아파트": {
    "speed": "slow"
  },
  "도산 우방아이유쉘": {
    "speed": "slow"
  },
  "도산2차호반": {
    "speed": "slow"
  },
  "도산대주1차파크빌": {
    "speed": "slow"
  },
  "도산대주2차파크빌": {
    "speed": "slow"
  },
  "도천중흥파크2단지": {
    "speed": "slow"
  },
  "동광양장례식장": {
    "speed": "slow"
  },
  "동남우미린풀하우스": {
    "fastZones": [
      "동남우미린풀하우스(G)"
    ],
    "speed": "mixed"
  },
  "동대휴먼시아4단지": {
    "speed": "slow"
  },
  "동림광신프로그레스아파트": {
    "speed": "slow"
  },
  "동산맨션아파트": {
    "speed": "slow"
  },
  "동신대부속한방병원": {
    "speed": "slow"
  },
  "동신아파트": {
    "speed": "slow"
  },
  "동아에스티 천안공장": {
    "fastZones": [
      "주차장"
    ],
    "speed": "mixed"
  },
  "동양관광레저(파인스톤CC)": {
    "speed": "slow"
  },
  "동원아트빌라": {
    "speed": "slow"
  },
  "두정e편한세상아파트": {
    "speed": "slow"
  },
  "두정동세광엔리치빌아파트2차": {
    "speed": "slow"
  },
  "두정동세광엔리치빌아파트3차": {
    "speed": "slow"
  },
  "두정한성필하우스1차": {
    "speed": "slow"
  },
  "두진백로아파트": {
    "speed": "slow"
  },
  "둔덕주공": {
    "speed": "slow"
  },
  "둔원고등학교": {
    "speed": "slow"
  },
  "둔포이지더원1단지아파트": {
    "speed": "slow"
  },
  "라이프타운아파트": {
    "speed": "slow"
  },
  "라인효친1차아파트": {
    "speed": "slow"
  },
  "라테라스 PH42": {
    "speed": "slow"
  },
  "럭키염주아파트": {
    "speed": "slow"
  },
  "레이크스타": {
    "speed": "slow"
  },
  "레자미3차아파트": {
    "speed": "slow"
  },
  "로얄링스 골프장": {
    "speed": "slow"
  },
  "룩소르퍼스트비즈타워": {
    "speed": "slow"
  },
  "르쉬모텔": {
    "speed": "slow"
  },
  "리더스타운": {
    "speed": "slow"
  },
  "리틀프린스관광호텔": {
    "speed": "slow"
  },
  "만경영광아파트": {
    "speed": "slow"
  },
  "매곡동부림1차아파트": {
    "speed": "slow"
  },
  "매곡아남아파트": {
    "speed": "slow"
  },
  "메디핏레하": {
    "speed": "slow"
  },
  "명석고등학교": {
    "speed": "slow"
  },
  "모아엘가 더 수완": {
    "fastZones": [
      "주차장"
    ],
    "speed": "mixed"
  },
  "모아엘가에듀파크아파트": {
    "speed": "slow"
  },
  "모아주택산업": {
    "fastZones": [
      "지하 주차장"
    ],
    "speed": "fast"
  },
  "모종1차삼일파라뷰더스위트": {
    "speed": "slow"
  },
  "모종2차삼일파라뷰센트럴": {
    "speed": "slow"
  },
  "모종2차한성필하우스": {
    "speed": "slow"
  },
  "모종캐슬어울림3단지": {
    "speed": "slow"
  },
  "목동올리브힐": {
    "speed": "slow"
  },
  "목천협성엠파이어": {
    "speed": "slow"
  },
  "목포근화네오빌1차아파트": {
    "speed": "slow"
  },
  "목포금호1차아파트": {
    "speed": "slow"
  },
  "목포백련지구천년가아파트": {
    "speed": "slow"
  },
  "목포삼성아파트": {
    "speed": "slow"
  },
  "목포에드가채움아파트": {
    "speed": "slow"
  },
  "목포우미파렌하이트아파트": {
    "speed": "slow"
  },
  "목포하당중흥S클래스센텀뷰": {
    "speed": "slow"
  },
  "목포하당풍경채어바니티": {
    "speed": "slow"
  },
  "무등": {
    "speed": "slow"
  },
  "무등산골드클래스2차": {
    "speed": "slow"
  },
  "무등파크봉산3차1단지아파트": {
    "speed": "slow"
  },
  "무안남악신동아파밀리에": {
    "speed": "slow"
  },
  "문흥라인3차": {
    "speed": "slow"
  },
  "미건테크노월드1": {
    "speed": "slow"
  },
  "미건테크노월드2차": {
    "speed": "slow"
  },
  "미룡금광베네스타": {
    "speed": "slow"
  },
  "미장아이파크": {
    "speed": "slow"
  },
  "반석마을4단지": {
    "speed": "slow"
  },
  "발연휴먼시아": {
    "speed": "slow"
  },
  "방선문5,6차빌리지": {
    "speed": "slow"
  },
  "배방더샾센트로아파트": {
    "speed": "slow"
  },
  "백두테크": {
    "speed": "slow"
  },
  "백석계룡리슈빌아파트": {
    "speed": "slow"
  },
  "백석마을중흥에스클래스아파트": {
    "speed": "slow"
  },
  "백석벽산블루밍1차아파트": {
    "speed": "slow"
  },
  "백석스타비즈지식산업센터": {
    "speed": "slow"
  },
  "베들레헴": {
    "speed": "slow"
  },
  "보람더하임": {
    "speed": "slow"
  },
  "보령대천휴먼시아": {
    "speed": "slow"
  },
  "보령동부아파트": {
    "speed": "slow"
  },
  "봉명선경아파트": {
    "speed": "slow"
  },
  "봉명아이파크": {
    "speed": "slow"
  },
  "봉명정한드리미아": {
    "speed": "slow"
  },
  "봉서산아이파크": {
    "speed": "slow"
  },
  "봉선남양휴튼1차": {
    "speed": "slow"
  },
  "봉선동르오네뜨아파트": {
    "speed": "slow"
  },
  "봉선동모아아파트2단지1차": {
    "speed": "slow"
  },
  "봉선동무등파크2차아파트": {
    "speed": "slow"
  },
  "봉선동무등파크3차2단지": {
    "speed": "slow"
  },
  "봉선동쌍용스윗닷홈": {
    "speed": "slow"
  },
  "봉선동포스코더샵아파트": {
    "speed": "slow"
  },
  "봉선라인3차아파트": {
    "speed": "slow"
  },
  "봉선한국아델리움3차": {
    "speed": "slow"
  },
  "봉선한국아델리움57더펜트": {
    "speed": "slow"
  },
  "부강이엔에스": {
    "speed": "slow"
  },
  "불당파크푸르지오2단지아파트": {
    "speed": "slow"
  },
  "불당파크푸르지오2단지오피스텔": {
    "speed": "slow"
  },
  "불당한성필하우스": {
    "speed": "slow"
  },
  "브리브광주바이롯데호텔": {
    "speed": "slow"
  },
  "빌앤더스오피스텔": {
    "speed": "slow"
  },
  "빛가람중흥S클래스센트럴1차아파트": {
    "fastZones": [
      "103동 지상 주차장(급속)"
    ],
    "speed": "mixed"
  },
  "빛가람중흥S클래스센트럴2차아파트": {
    "speed": "slow"
  },
  "빛가람코오롱하늘채아파트": {
    "fastZones": [
      "지하 2층"
    ],
    "speed": "mixed"
  },
  "산꽃벚꽃마을오토캠핑장": {
    "speed": "slow"
  },
  "산내들아파트": {
    "speed": "slow"
  },
  "산정태양아파트": {
    "speed": "slow"
  },
  "살롱드빌리지": {
    "speed": "slow"
  },
  "삼성상사": {
    "speed": "slow"
  },
  "삼풍그린파크": {
    "speed": "slow"
  },
  "상무중흥2단지": {
    "speed": "slow"
  },
  "상아아파트": {
    "speed": "slow"
  },
  "서강아파트": {
    "speed": "slow"
  },
  "서부신시가지호반베르디움": {
    "speed": "slow"
  },
  "서산대산휴먼시아": {
    "speed": "slow"
  },
  "서산드림네트웍스": {
    "speed": "slow"
  },
  "서산부영아파트": {
    "speed": "slow"
  },
  "서산삼호아파트": {
    "speed": "slow"
  },
  "서산석림주공3단지": {
    "speed": "slow"
  },
  "서산센트럴코아루아파트": {
    "speed": "slow"
  },
  "서산수골프앤리조트": {
    "speed": "slow"
  },
  "서산예천주공1단지": {
    "speed": "slow"
  },
  "서산테크노밸리우미린아파트": {
    "speed": "slow"
  },
  "서신이편한세상아파트": {
    "speed": "slow"
  },
  "서천클래시움아파트": {
    "speed": "slow"
  },
  "서호E타운아파트": {
    "speed": "slow"
  },
  "석문위스테이트": {
    "speed": "slow"
  },
  "선교지구우방아이유쉘1차": {
    "speed": "slow"
  },
  "선원대주아파트": {
    "speed": "slow"
  },
  "성산공원": {
    "speed": "slow"
  },
  "성하의료재단 누가병원": {
    "speed": "slow"
  },
  "세계수영선수촌중흥S클래스센트럴": {
    "speed": "slow"
  },
  "세명대부속한방병원세명의원": {
    "speed": "slow"
  },
  "세아베스틸군산공장": {
    "speed": "slow"
  },
  "세아아파트": {
    "speed": "slow"
  },
  "세영더조은아파트": {
    "speed": "slow"
  },
  "세영렌트카": {
    "speed": "slow"
  },
  "세원테마빌아파트": {
    "speed": "slow"
  },
  "세종갤러리밸류시티": {
    "speed": "slow"
  },
  "세종그랑시아": {
    "speed": "slow"
  },
  "세종청정아파트": {
    "speed": "slow"
  },
  "세종푸르지오시티1차": {
    "speed": "slow"
  },
  "세창리베아파트": {
    "speed": "slow"
  },
  "센텀CGV타워": {
    "speed": "slow"
  },
  "센트럴광천더퍼스트": {
    "speed": "slow"
  },
  "센트럴파크": {
    "speed": "slow"
  },
  "셀트리온제약": {
    "speed": "slow"
  },
  "셀트리온제약진천": {
    "speed": "slow"
  },
  "소공빌딩": {
    "speed": "slow"
  },
  "소촌EG스위트밸리3차": {
    "speed": "slow"
  },
  "소촌성화파인빌": {
    "speed": "slow"
  },
  "소호동목련아파트": {
    "speed": "slow"
  },
  "송곡신일아파트": {
    "speed": "slow"
  },
  "송광3차아파트": {
    "speed": "slow"
  },
  "송광파크2차아파트": {
    "speed": "slow"
  },
  "송정동대화아파트": {
    "speed": "slow"
  },
  "송정동신한화아파트": {
    "speed": "slow"
  },
  "수송코아루": {
    "speed": "slow"
  },
  "수완801": {
    "speed": "slow"
  },
  "수완에너지주식회사": {
    "speed": "slow"
  },
  "수완현진에버빌": {
    "speed": "slow"
  },
  "수완호반베르디움1차아파트": {
    "speed": "slow"
  },
  "순천금호어울림더파크2차": {
    "speed": "slow"
  },
  "순천북부교회": {
    "speed": "slow"
  },
  "순천시온교회": {
    "speed": "slow"
  },
  "순천시청(순천시미생물센터)": {
    "speed": "slow"
  },
  "순천오천영무예다음": {
    "speed": "slow"
  },
  "순천의료법인청울의료재단": {
    "speed": "slow"
  },
  "순천향대학교": {
    "speed": "slow"
  },
  "스마트시티주상복합아파트5단지": {
    "speed": "slow"
  },
  "스마트파크지식산업센터": {
    "speed": "slow"
  },
  "스테이오늘": {
    "speed": "slow"
  },
  "스페이스솔루션": {
    "speed": "slow"
  },
  "스프링데일CC골프텔": {
    "speed": "slow"
  },
  "시현마을LH1단지아파트": {
    "speed": "slow"
  },
  "신기휴스티지": {
    "speed": "slow"
  },
  "신대도서관": {
    "speed": "slow"
  },
  "신성대학교": {
    "speed": "slow"
  },
  "신안동 국제미소래": {
    "speed": "slow"
  },
  "신안비치팔레스1차": {
    "speed": "slow"
  },
  "신안실크밸리": {
    "speed": "slow"
  },
  "신흥종합건설": {
    "speed": "slow"
  },
  "신흥타운6차310동": {
    "speed": "slow"
  },
  "아름다운컨벤션웨딩홀": {
    "speed": "slow"
  },
  "아산삼정백조아파트": {
    "speed": "slow"
  },
  "아산삼환나우빌아파트": {
    "speed": "slow"
  },
  "아산상아주공아파트": {
    "speed": "slow"
  },
  "아산성대유통": {
    "speed": "slow"
  },
  "아산신한아파트": {
    "speed": "slow"
  },
  "아산씨오토몰": {
    "speed": "slow"
  },
  "아산엘크루아파트": {
    "speed": "slow"
  },
  "아산온천마을아파트": {
    "speed": "slow"
  },
  "아산온천미소지움아파트": {
    "speed": "slow"
  },
  "아산이지더원2단지아파트": {
    "speed": "slow"
  },
  "아산친오애아파트": {
    "speed": "slow"
  },
  "아산코아루아파트": {
    "speed": "slow"
  },
  "아산코윈테크": {
    "speed": "slow"
  },
  "아산한미아파트": {
    "speed": "slow"
  },
  "아산한성필하우스6차아파트": {
    "speed": "slow"
  },
  "아이누리아파트1단지": {
    "speed": "slow"
  },
  "아이누리아파트2단지": {
    "speed": "slow"
  },
  "아이빌아파트": {
    "speed": "slow"
  },
  "아일랜드 리솜": {
    "speed": "slow"
  },
  "애플무인텔": {
    "speed": "slow"
  },
  "양동센트럴뷰": {
    "speed": "slow"
  },
  "어등산한국아델리움2단지": {
    "speed": "slow"
  },
  "에스무인텔": {
    "speed": "slow"
  },
  "에이스타운4차아파트": {
    "speed": "slow"
  },
  "에이치비솔루션": {
    "speed": "slow"
  },
  "엑스큐브빌딩": {
    "speed": "slow"
  },
  "엘라이즈풀빌라": {
    "speed": "slow"
  },
  "엘엑스하우시스청주공장": {
    "speed": "slow"
  },
  "엘지생활건강음성물류센터": {
    "speed": "slow"
  },
  "엘지헬로비전 전북방송": {
    "speed": "slow"
  },
  "엘지헬로비전 충남방송": {
    "speed": "slow"
  },
  "엘케이건설": {
    "speed": "slow"
  },
  "여수대광로제비앙아파트": {
    "speed": "slow"
  },
  "여수미평주공2단지": {
    "speed": "slow"
  },
  "여수베네치아호텔앤리조트": {
    "speed": "slow"
  },
  "여수새중앙교회": {
    "speed": "slow"
  },
  "여수신동아아파트": {
    "speed": "slow"
  },
  "여수중앙아파트": {
    "speed": "slow"
  },
  "여수프라임시티": {
    "speed": "slow"
  },
  "연산골드클래스8차아파트": {
    "speed": "slow"
  },
  "열매마을1단지": {
    "speed": "slow"
  },
  "영보화학": {
    "speed": "slow"
  },
  "영천마을주공9단지": {
    "speed": "slow"
  },
  "예산LH행복1단지": {
    "speed": "slow"
  },
  "예산산마루": {
    "speed": "slow"
  },
  "예산유익아파트": {
    "speed": "slow"
  },
  "예산평화2차아파트": {
    "speed": "slow"
  },
  "예수대학교": {
    "speed": "slow"
  },
  "오가우성아파트": {
    "speed": "slow"
  },
  "오송힐데스하임아파트": {
    "speed": "slow"
  },
  "오치동럭키아파트": {
    "speed": "slow"
  },
  "오투그란데1차1단지": {
    "speed": "slow"
  },
  "옥천더퍼스트이안아파트": {
    "speed": "slow"
  },
  "옥천문정3단지아파트": {
    "speed": "slow"
  },
  "옥천현대아파트": {
    "speed": "slow"
  },
  "온세계아이조움": {
    "speed": "slow"
  },
  "온양힐스테이트": {
    "speed": "slow"
  },
  "온천삼일파라뷰시그니처": {
    "speed": "slow"
  },
  "옵트론텍": {
    "speed": "slow"
  },
  "완주운곡지구 공영주차장": {
    "fastZones": [
      "주차장"
    ],
    "speed": "mixed"
  },
  "용곡동일하이빌하이시티3단지": {
    "speed": "slow"
  },
  "용봉동3차대주파크빌": {
    "speed": "slow"
  },
  "용봉동우미아파트": {
    "speed": "slow"
  },
  "용봉중흥아파트": {
    "speed": "slow"
  },
  "우리본병원": {
    "speed": "slow"
  },
  "우정에쉐르아파트": {
    "speed": "slow"
  },
  "운림라인2차아파트": {
    "speed": "slow"
  },
  "운암동롯데캐슬": {
    "speed": "slow"
  },
  "운암동한국아델리움57에듀힐즈": {
    "speed": "slow"
  },
  "운암산대광로제비앙": {
    "speed": "slow"
  },
  "월봉일성아파트": {
    "speed": "slow"
  },
  "유성숲오투그란데3차아파트": {
    "speed": "slow"
  },
  "유수장미아파트": {
    "speed": "slow"
  },
  "유엘피": {
    "speed": "slow"
  },
  "율량대원3차아파트": {
    "speed": "slow"
  },
  "음성극동미라주아파트": {
    "speed": "slow"
  },
  "음성대소사랑으로부영": {
    "speed": "slow"
  },
  "음성쌍용예가아파트": {
    "speed": "slow"
  },
  "음성유수장미아파트": {
    "speed": "slow"
  },
  "음성조원무궁화아파트": {
    "speed": "slow"
  },
  "음성한성진주아파트": {
    "speed": "slow"
  },
  "읍내휴먼시아아파트": {
    "speed": "slow"
  },
  "이글골프연습장": {
    "speed": "slow"
  },
  "이안더서산아파트": {
    "speed": "slow"
  },
  "이안음성대소아파트": {
    "speed": "slow"
  },
  "이안큐브오피스텔": {
    "speed": "slow"
  },
  "이편한세상순천": {
    "speed": "slow"
  },
  "이편한세상순천어반타워": {
    "fastZones": [
      "주차장"
    ],
    "speed": "mixed"
  },
  "이편한세상여수더퍼스트": {
    "speed": "slow"
  },
  "익산명일아파트": {
    "speed": "slow"
  },
  "익산스위트밸리아파트": {
    "speed": "slow"
  },
  "인지디스플레이": {
    "speed": "slow"
  },
  "일곡현대3차": {
    "speed": "slow"
  },
  "임오천안쌍용상가": {
    "speed": "slow"
  },
  "입장한성아파트": {
    "speed": "slow"
  },
  "자생한방병원 대전지점": {
    "speed": "slow"
  },
  "자연아파트": {
    "speed": "slow"
  },
  "자화전자": {
    "speed": "slow"
  },
  "장동주공아파트": {
    "speed": "slow"
  },
  "장항이테크더리브아파트": {
    "speed": "slow"
  },
  "장흥건산주공아파트": {
    "speed": "slow"
  },
  "장흥미래3차": {
    "speed": "slow"
  },
  "장흥코아루해피트리아파트": {
    "speed": "slow"
  },
  "장흥토광미르채아파트": {
    "speed": "slow"
  },
  "전북혁신도시우미린아파트2단지": {
    "speed": "slow"
  },
  "전주거성근영1차아파트": {
    "speed": "slow"
  },
  "전주대명까치맨션": {
    "speed": "slow"
  },
  "전주병원": {
    "speed": "slow"
  },
  "전주송천아이파크6단지": {
    "speed": "slow"
  },
  "전주우아우신자치관리위원회": {
    "speed": "slow"
  },
  "전주한강아파트관리사무소": {
    "speed": "slow"
  },
  "전주호성우신아파트": {
    "speed": "slow"
  },
  "전주효자롯데2차아파트": {
    "speed": "slow"
  },
  "정읍대광로제비앙아파트": {
    "speed": "slow"
  },
  "정채움": {
    "speed": "slow"
  },
  "제일기업": {
    "speed": "slow"
  },
  "제일기업 퍼스트빌": {
    "speed": "slow"
  },
  "제천로즈웰모산힐": {
    "speed": "slow"
  },
  "제천병원": {
    "speed": "slow"
  },
  "제천부영아파트": {
    "speed": "slow"
  },
  "제천장락파라디아아파트": {
    "speed": "slow"
  },
  "제천행복주택": {
    "speed": "slow"
  },
  "제천현대아파트": {
    "speed": "slow"
  },
  "젠스필드CC": {
    "speed": "slow"
  },
  "조례시영아파트": {
    "speed": "slow"
  },
  "조례영무예다음": {
    "speed": "slow"
  },
  "조례주공3차": {
    "speed": "slow"
  },
  "주식회사 네패스라웨": {
    "speed": "slow"
  },
  "주식회사 마리앙스": {
    "speed": "slow"
  },
  "주식회사잔나비": {
    "speed": "slow"
  },
  "주한아파트": {
    "speed": "slow"
  },
  "죽림호반베르디움": {
    "speed": "slow"
  },
  "중마시영아파트": {
    "speed": "slow"
  },
  "중부보안": {
    "speed": "slow"
  },
  "중앙경찰학교": {
    "speed": "slow"
  },
  "중촌시영": {
    "speed": "slow"
  },
  "중흥S클래스1단지": {
    "speed": "slow"
  },
  "중흥S클래스아파트": {
    "speed": "slow"
  },
  "증평두리지골프클럽": {
    "speed": "slow"
  },
  "증평일진뜨리에아파트": {
    "speed": "slow"
  },
  "증평파라디아1차아파트": {
    "speed": "slow"
  },
  "직산세광엔리치빌1단지2차": {
    "speed": "slow"
  },
  "직산우성8차아파트": {
    "speed": "slow"
  },
  "직산청솔아파트": {
    "speed": "slow"
  },
  "직산한양수자인비다펠리즈": {
    "speed": "slow"
  },
  "진성공인중개사": {
    "speed": "slow"
  },
  "진월대주2차아파트": {
    "speed": "slow"
  },
  "진월동광명아파트": {
    "speed": "slow"
  },
  "진월삼익2차아파트": {
    "speed": "slow"
  },
  "진월현대2차아파트": {
    "speed": "slow"
  },
  "진월현대3차아파트": {
    "speed": "slow"
  },
  "진천건영아모리움양우내안애": {
    "speed": "slow"
  },
  "진천우미린스테이아파트": {
    "speed": "slow"
  },
  "차스타워본관": {
    "speed": "slow"
  },
  "차스타워신관": {
    "speed": "slow"
  },
  "창원일우아파트대표자회의": {
    "speed": "slow"
  },
  "채운공원휴먼빌": {
    "speed": "slow"
  },
  "채운휴먼시아아파트": {
    "speed": "slow"
  },
  "챰챰존빌딩": {
    "speed": "slow"
  },
  "천년나무2단지": {
    "speed": "slow"
  },
  "천안 쌍용두산위브아파트": {
    "speed": "slow"
  },
  "천안계룡리슈빌아파트": {
    "speed": "slow"
  },
  "천안더리치빌2차": {
    "speed": "slow"
  },
  "천안랜드마크타워": {
    "speed": "slow"
  },
  "천안마치에비뉴4차": {
    "speed": "slow"
  },
  "천안메가시티1": {
    "speed": "slow"
  },
  "천안백석3차": {
    "speed": "slow"
  },
  "천안백석천년나무1단지": {
    "speed": "slow"
  },
  "천안보금자리아파트": {
    "speed": "slow"
  },
  "천안부경파크빌아파트": {
    "speed": "slow"
  },
  "천안불당지웰시티푸르지오1단지 오피스텔": {
    "speed": "slow"
  },
  "천안신방한라비발디아파트": {
    "speed": "slow"
  },
  "천안쌍용역푸르지오아파트": {
    "speed": "slow"
  },
  "천안역필하우스에듀시티2단지": {
    "speed": "slow"
  },
  "천안역필하우스에듀시티2단지(급속)": {
    "fastZones": [
      "주차장"
    ],
    "speed": "fast"
  },
  "천안우리병원": {
    "speed": "slow"
  },
  "천안이안더센트럴아파트": {
    "speed": "slow"
  },
  "천안일봉공원호반써밋센트럴파크": {
    "fastZones": [
      "102동 지하 2층 08기둥",
      "103동 지하 1층 14기둥",
      "106동 지하 2층 55기둥",
      "109동 지하 2층 63기둥"
    ],
    "speed": "mixed"
  },
  "천안주공6단지1차": {
    "speed": "slow"
  },
  "천안프라지움6차": {
    "speed": "slow"
  },
  "천안프라지움7차": {
    "speed": "slow"
  },
  "천안한양수자인에코시티": {
    "speed": "slow"
  },
  "천안향목그라비스아파트": {
    "speed": "slow"
  },
  "청당산운마을5단지아파트": {
    "speed": "slow"
  },
  "청수경남아너스빌": {
    "speed": "slow"
  },
  "청수골프랜드": {
    "speed": "slow"
  },
  "청수중흥S클래스아파트": {
    "speed": "slow"
  },
  "청양훈요양병원": {
    "speed": "slow"
  },
  "청원리치아노오피스텔": {
    "speed": "slow"
  },
  "청주뉴타운아파트": {
    "speed": "slow"
  },
  "청주분평6단지": {
    "speed": "slow"
  },
  "청주시청문화재과": {
    "speed": "slow"
  },
  "청주신라아파트": {
    "speed": "slow"
  },
  "초록마을2단지아파트": {
    "speed": "slow"
  },
  "충무병원": {
    "speed": "slow"
  },
  "충무병원주차장": {
    "speed": "slow"
  },
  "충주남산동일하이빌": {
    "speed": "slow"
  },
  "충주달빛마을아파트": {
    "speed": "slow"
  },
  "충주럭키문화아파트": {
    "speed": "slow"
  },
  "충주목행새한아파트": {
    "speed": "slow"
  },
  "충주세영첼시빌아파트": {
    "speed": "slow"
  },
  "충주스타CC": {
    "speed": "slow"
  },
  "충주안림천년나무1단지": {
    "speed": "slow"
  },
  "충주유원2차아파트": {
    "speed": "slow"
  },
  "충주육미천하": {
    "speed": "slow"
  },
  "충주첨단행복주택": {
    "speed": "slow"
  },
  "충주청보테라스타워": {
    "speed": "slow"
  },
  "충청남도서산의료원": {
    "speed": "slow"
  },
  "충청북도충주의료원": {
    "speed": "slow"
  },
  "충청안전체험교육장": {
    "speed": "slow"
  },
  "코스모신소재": {
    "speed": "slow"
  },
  "타워써미트": {
    "speed": "slow"
  },
  "탄동새마을금고": {
    "speed": "slow"
  },
  "탕정호반써밋그랜드마크2차": {
    "speed": "slow"
  },
  "태성산업익산힐스코트": {
    "speed": "slow"
  },
  "태안남문미소지움아파트": {
    "speed": "slow"
  },
  "태안대림아파트": {
    "speed": "slow"
  },
  "태안동문1주공아파트": {
    "speed": "slow"
  },
  "태안코아루3차아파트": {
    "speed": "slow"
  },
  "태평삼부4단지": {
    "speed": "slow"
  },
  "토요타 광주 전시장/서비스": {
    "speed": "slow"
  },
  "투유1차아파트": {
    "speed": "slow"
  },
  "트리빙하우스": {
    "speed": "slow"
  },
  "판암주공1,2단지": {
    "speed": "slow"
  },
  "평동한라아파트": {
    "speed": "slow"
  },
  "평화양우내안애아파트": {
    "speed": "slow"
  },
  "포레나 청주매봉": {
    "fastZones": [
      "P4-107동 앞 (급속)"
    ],
    "speed": "mixed"
  },
  "포레스트 리솜": {
    "speed": "slow"
  },
  "포스코모빌리티 후판사업실 광양 1공장": {
    "speed": "slow"
  },
  "포스코모빌리티솔루션 천안본사": {
    "speed": "slow"
  },
  "포스코모빌리티솔루션_천안": {
    "speed": "slow"
  },
  "푸건식품": {
    "speed": "slow"
  },
  "풍암대주파크빌2단지": {
    "speed": "slow"
  },
  "풍암모아아파트": {
    "speed": "slow"
  },
  "프라임로즈아파트": {
    "speed": "slow"
  },
  "프라지움5차아파트": {
    "speed": "slow"
  },
  "프라지움9차아파트": {
    "speed": "slow"
  },
  "하가영무예다음아파트": {
    "speed": "slow"
  },
  "하나비전감리교회 엘림하우스": {
    "speed": "slow"
  },
  "하복대삼일아파트": {
    "speed": "slow"
  },
  "하이스타운1차": {
    "speed": "slow"
  },
  "하이트진로 청주공장": {
    "speed": "slow"
  },
  "하이프라자 군산경암점": {
    "speed": "slow"
  },
  "하이프라자 서광주본점": {
    "speed": "slow"
  },
  "한경로얄파크": {
    "speed": "slow"
  },
  "한국건강관리협회 전남지부": {
    "speed": "slow"
  },
  "한국농어촌공사전북지역본부": {
    "speed": "slow"
  },
  "한국산업인력관리공단 전남서부지사": {
    "speed": "slow"
  },
  "한국섬진흥원": {
    "speed": "slow"
  },
  "한국세라믹기술원": {
    "speed": "slow"
  },
  "한국타이어테크놀로지": {
    "speed": "slow"
  },
  "한라비발디아파트": {
    "speed": "slow"
  },
  "한라아파트": {
    "speed": "slow"
  },
  "한빛원자력본부": {
    "speed": "slow"
  },
  "한신코아아파트": {
    "speed": "slow"
  },
  "한옥호텔영산재전남개발공사": {
    "speed": "slow"
  },
  "한옥호텔오동재전남개발공사": {
    "speed": "slow"
  },
  "한정헌": {
    "speed": "slow"
  },
  "한화포레나 유성": {
    "fastZones": [
      "P1주차장",
      "P2주차장",
      "P3주차장"
    ],
    "speed": "mixed"
  },
  "한화포레나 제주에듀시티": {
    "speed": "slow"
  },
  "한화포레나 천안노태1단지": {
    "fastZones": [
      "주차장 (급속)"
    ],
    "speed": "mixed"
  },
  "한화포레나 천안노태2단지": {
    "fastZones": [
      "주차장 (급속)"
    ],
    "speed": "mixed"
  },
  "행복의아침": {
    "speed": "slow"
  },
  "현대그린아파트": {
    "speed": "slow"
  },
  "현대트랜시스지곡공장기숙사": {
    "speed": "slow"
  },
  "협진훼미리": {
    "speed": "slow"
  },
  "호려울1단지아파트": {
    "speed": "slow"
  },
  "호반써밋 대전용산2": {
    "fastZones": [
      "주차장"
    ],
    "speed": "mixed"
  },
  "호반써밋 대전용산4": {
    "fastZones": [
      "401동 B2 1, 2라인",
      "402동 B1 1, 2라인",
      "402동 B2 1, 2라인"
    ],
    "speed": "mixed"
  },
  "호반써밋 위파크 마륵공원": {
    "fastZones": [
      "101동 지하 2층 J02기둥",
      "105동 지하 2층 I06기둥",
      "106동 지하 2층 D12기둥",
      "107동 지하 2층 M08기둥",
      "108동 지하 2층 J16기둥",
      "110동 지하 2층 Y27기둥",
      "111동 지하 2층 O25기둥",
      "113동 지하 2층 S29기둥",
      "114동 지하 2층 Y37기둥",
      "115동 지하 2층 Y38기둥",
      "BL층 G07기둥",
      "BL층 근생주차장"
    ],
    "speed": "mixed"
  },
  "호반써밋 제주용담": {
    "fastZones": [
      "주차장 (급속)"
    ],
    "speed": "mixed"
  },
  "호반써밋그랜드파크3BL": {
    "speed": "slow"
  },
  "호반써밋남악오룡2차아파트": {
    "speed": "slow"
  },
  "호반써밋천안삼룡": {
    "fastZones": [
      "주차장"
    ],
    "speed": "mixed"
  },
  "호텔인터시티": {
    "speed": "slow"
  },
  "홀리어스오피스텔": {
    "speed": "slow"
  },
  "홍성 내포경남아너스빌": {
    "speed": "slow"
  },
  "홍성무지개아파트": {
    "speed": "slow"
  },
  "홍성세광엔리치타워": {
    "speed": "slow"
  },
  "홍성신동아파밀리에": {
    "speed": "slow"
  },
  "홍성아르페온2차": {
    "speed": "slow"
  },
  "홍성이틀모텔": {
    "speed": "slow"
  },
  "화순유창3차아파트": {
    "speed": "slow"
  },
  "화정 한양아파트": {
    "speed": "slow"
  },
  "화정광명아파트": {
    "speed": "slow"
  },
  "화정금호1차": {
    "speed": "slow"
  },
  "화정금호3차아파트": {
    "speed": "slow"
  },
  "화정신동아": {
    "speed": "slow"
  },
  "화정중흥아파트": {
    "speed": "slow"
  },
  "효다움요양병원": {
    "speed": "slow"
  },
  "효성흑석마을": {
    "speed": "slow"
  },
  "효천우미린더퍼스트아파트": {
    "speed": "slow"
  },
  "효천코오롱하늘채": {
    "speed": "slow"
  },
  "힐스테이트각화": {
    "speed": "slow"
  }
};
