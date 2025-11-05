이번 프로젝트에서는 OpenWeather API를 활용해 현재 날씨 정보를 조회하는 기능을 구현했다.
fetch 요청에 res.ok 검사와 try/catch를 적용하여 네트워크 오류, JSON 파싱 실패, 인증 오류(401) 등을 통합 처리했고,
AbortController로 8초 타임아웃을 설정해 비정상적인 대기 상태를 방지했다.
또한 loading, error, empty 상태를 명확히 구분하여 사용자에게 현재 진행 상황을 직관적으로 알릴 수 있도록 했다.
