const express = require('express');
const router = express.Router();

// 메인 블로그 페이지
router.get('/', (req, res) => {
  res.render('main', {
    title: '블러그 - 아이폰17 사전예약 한눈에! SKT·KT·LG U+ 통신사별 혜택·최대 30% 할인 조건·사은품과 가격 비교 & 자급제(쿠팡·11번가) 엠엔프라이스',
    description: '아이폰17 사전예약 한정 혜택! 최대 30% 할인·사은품, 아이폰17 프로·프로맥스·에어. SKT·KT·LG U+·쿠팡 자급제 가격·요금제 비교와 색상·배송·개통까지 엠엔프라이스에서',
    keywords: '아이폰17, 아이폰17사전예약, 아이폰17프로, 아이폰17에어, 최대30%할인, 사은품, 자급제, 쿠팡자급제, 요금제비교, SKT, KT, LG유플러스',
    ogImage: 'https://img.mnprice.com/data/upload/mnprice_new_logo.png',
    canonical: 'https://www.mnprice.com/board/main.do'
  });
});

module.exports = router;


