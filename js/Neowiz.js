$(function(){
    // header --------------------------------------------------------------
    // header의 메뉴배경과 서브메뉴
    $('header').hover(function(){
        $(this).find('.sub-menu').show();
        $('.sub-menu-bg').stop().slideDown(200);
        $('.sub-menu-bg').removeClass('active');
    }, function(){
        $(this).find('.sub-menu').hide();
        $('.sub-menu-bg').stop().slideUp();
        $('.sub-menu-bg').addClass('active');
    });
    // 화면크기 체크 후 높이값 강제 적용
    // (헤더백그라운드 때문에 화면 크기 바뀌면 백그라운드가 미디어쿼리 길이로 적용되는 문제 때문에...)
    function updateSubMenuBgHeight() {
        const $windowWidth = $(window).width();
        if($windowWidth > 1280) {
            $('.sub-menu-bg').css('height', '400px');
        }
        else {
            $('.sub-menu-bg').css('height', '120vh');
        }
    }
    // 처음 로드시 실행
    updateSubMenuBgHeight();
    // 화면 리사이즈될 때 실행
    $(window).resize(function() {
        updateSubMenuBgHeight();
    });

    // hide()/show()는 인라인 스타일을 박아버려서 클래스 토글과 충돌함
    // 그래서 혹시 남아있을 인라인 스타일은 한번 초기화
    $('.sub-menu').attr('style', '');
    // 1280px 버전 메뉴바 클릭시 팝업메뉴 등장 / close아이콘 누르면 사라짐 ---------------
   $('.menu-toggle-btn').on('click', function(e){
        // 링크 이동 막기
        e.preventDefault();

        // 메뉴바 아이콘하고 close아이콘 전환
        $(this).toggleClass('change');
        // 메뉴바 클릭하면 배경 보이기
        $('.sub-menu-bg').toggleClass('show');
        // 메뉴바 클릭하면 메인메뉴 보이기
        $('.main-menu').toggleClass('show');
        // 메뉴바 클릭하면 global 보이기
        $('.global').toggleClass('show');

        // 모바일(1280이하)에서만 스크롤 막기
        if(window.innerWidth <= 1280) {
            // 만약 메인메뉴가 보인다면
            if($('.sub-menu-bg').hasClass('show')) {
                // 스크롤 막기
                $('body').addClass('no-scroll');
            }
            // 만약 메인메뉴가 보이지 않는다면
            else {
                // 스크롤 풀기
                $('body').removeClass('no-scroll');
                // 서브메뉴도 안보이기
                $('.sub-menu').removeClass('show');
            }
        }
   });
   // 메인메뉴 항목 클릭(서브메뉴 제어)-아코디언
   $('.main-menu > li > a').on('click', function(e) {
    e.preventDefault();
    // 자기 서브메뉴
    const $submenu = $(this).siblings('.sub-menu');
    // 다른 서브메뉴는 닫기
    $('.sub-menu').not($submenu).removeClass('show');
    // 클릭한 목록만 열기/닫기
    $submenu.toggleClass('show');
   });

    // header의 한글영문 버전 스위치
    // 처음에 드롭다운 메뉴 숨김
    $('.global a:last-child').hide();
    // global클릭시 드롭다운 토글
    $('.global a').click(function(){
        $('.global a:last-child').toggle();
    });
    // 드롭다운 메뉴 언어 클릭 시 바뀜
    $('.global a:last-child span').click(function(e) {
        e.stopPropagation();
        let selectedLang = $(this).text(); // KR or EN
        $('.global .current-lang').text(selectedLang); // 위에 글자 바꿈
        $('.global a:last-child').hide(); // 선택 후 드롭다운메뉴 닫기
    });

    // header의 스크롤에 따른 숨김/보임 -----------------
    const $header = $('header');
    let scrollTimer;

    // 스크롤 위치가 0일때 (맨 위)
    if($(window).scrollTop() === 0) {
        $header.removeClass('bgColor');
    }

    $(window).on('scroll', function() {
        // 숨김/보임 로직
        clearTimeout(scrollTimer);
        $header.addClass('hidden');
        scrollTimer = setTimeout(function() {
            $header.removeClass('hidden');
        }, 200);

        if($(this).scrollTop() > 0) {
            // 스크롤 내렸을때 클래스 추가
            $header.addClass('bgColor');
        }
        else {
            // 맨 위에 있을 때 클래스 제거
            $header.removeClass('bgColor');
        }
    });

    // section1 ------------------------------------------------------------
    // swiper
    const swiper1 = new Swiper('.swiper1', {
        loop: true,
        // autoplay: {
        //     delay: 3000,
        // },
        effect: 'fade',
        speed: 600,
    });

    let tapText = ['P의 거짓', '브라운더스트2', '고양이와 스프'];
    let tapText2 = ['벨에포크 시대를 배경으로 펼쳐지는 잔혹동<br>화 액션 게임',
                    '하이엔드 2D 그래픽으로 즐기는 명작 JRPG',
                    '집사들을 위한 힐링 방치형 고양이 게임'];

    const swiper2 = new Swiper('.swiper2', {
        slidesPerView: 1,
        loop: true,
        autoplay: {
            delay: 3000
        },
        effect: 'fade',
        fadeEffect: {
            crossFade: true // 배경전환 부드럽게
        },
        speed: 800,

        on: {
             // 첫 진입시 캐릭터 이미지 등장(슬라이더가 처음 초기화(init)될 때 실행됨.)
            init() {
                // 현재 활성 슬라이드(초기화 시 0번)
                const firstSlide = this.slides[this.activeIndex];
                // 슬라이드 안에 있는 캐릭터 이미지
                const firstImg = firstSlide?.querySelector('.slide-in-character');
                // 등장 애니메이션 클래스 추가 (오른쪽에서 등장)
                firstImg?.classList.add('img-in-right');
                if($(window).width() <= 1280) {
                    firstImg?.classList.add('img-in-center');
                }
            },

            // 슬라이드가 변경되기 직전에 실행됨.
            slideChangeTransitionStart() {
                const swiper = this;

                // 기존 클래스 제거(페이지네이션 등으로 여러 슬라이드를 건너뛰었을 때, 중간 슬라이드의 클래스 초기화)
                document.querySelectorAll('.slide-in-character').forEach((img)=> {
                    img.classList.remove('img-in-right', 'img-out-left');
                });

                // 현재 슬라이드 (바뀔 슬라이드)
                const activeSlide = swiper.slides[swiper.activeIndex];
                // 이전 슬라이드 (지금 화면에 보이던 슬라이드)
                const prevSlide = swiper.slides[swiper.previousIndex];

                // 각 슬라이드에서 캐릭터 이미지 요소 찾기
                const activeImg = activeSlide?.querySelector('.slide-in-character');
                const prevImg = prevSlide?.querySelector('.slide-in-character');

                // 항상 같은 방향으로 애니메이션 고정
                activeImg?.classList.add('img-in-right');
                prevImg?.classList.add('img-out-left');

                if($(window).width() <= 1280) {
                    activeImg?.classList.add('img-in-center');
                    prevImg?.classList.add('img-out-top');
                }
            },
        },

        pagination: {
            el: '.swiper-pagination',
            clickable: true,
            renderBullet: function (index, className) {
                return '<span class="' + className + '"><p>' + (tapText[index]) + '</p><small>' + (tapText2[index]) + '</small></span>';
            },
        },

        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
    });
    swiper1.controller.control = swiper2;
    swiper2.controller.control = swiper1;

    // 슬라이드 실행/일시정지
    let sw = 0;

    $('.play-pause').click(function() {
        console.log('클릭됨');
        if(sw === 0) {
            swiper2.autoplay.stop();
            $('.play').show();
            $('.pause').hide();
            sw = 1;
        }
        else {
            swiper2.autoplay.start();
            $('.play').hide();
            $('.pause').show();
            sw = 0;
        }
    });

    // section3 Rolling되는 부분 ----------------------------------------------------------

    // 롤링하려면 슬라이드수가 8개 이상있어야한다(더 많은게 나은듯)
    // 기존 내 슬라이드 복제, 스와이퍼보다 먼저 수행
    const swiperRolling = document.querySelector('.swiper3');
    const swiperWrapper = document.querySelector('.swiper3 .swiper-wrapper');
    const cloneSlides = swiperWrapper.querySelectorAll('.swiper-slide');

    if(cloneSlides.length > 0 && cloneSlides.length <= 12) {
        cloneSlides.forEach((slide)=> {
            // true면 내부 요소까지 전부 복제
            const clone = slide.cloneNode(true);
            swiperWrapper.appendChild(clone);
        });
    }
    console.log('슬라이드 총 개수:', document.querySelectorAll('.swiper3 .swiper-slide').length);

    // 복제 후 스와이퍼 실행
    const GamesSwiperRolling = new Swiper('.swiper3', {
        // 'auto'가 아닌 숫자면 slide의 너비를 고정값으로 꼭 줘야한다함
        slidesPerView: 'auto',
        // slide가 고정값이면 제대로 작용 안할 수 있음 여유공간이 없으면..
        spaceBetween: 20,
        // loop: true,
        // loopAdditionalSlides: 8, // 슬라이드 복제인데 필요 없는듯
        // speed: 3000,
        // autoplay: {
        //     delay: 0,
        //     disableOnInteraction: false,
        //     pauseOnMouseEnter: true,
        // },
        // freeMode: false,
        // 터치, 마우스 드래그 모두 막기
        allowTouchMove: false,
        // 마우스 드래그효과 활성화
        simulateTouch: true,
        // 커서가 손 모양으로 바뀌는것
        grabCursor: true,
    });

    let translateX = 0;     // 초기 X축 위치(왼쪽으로 이동할 값)
    let speed = 0.7;        // 슬라이드가 움직이는 속도(값이 클수록 빨리 움직임)
    let isPaused = false;   // 마우스 hover여부를 판단하는 변수(true면 멈춤)

    // 슬라이드를 좌우로 계속 움직이게 하는 함수(requestAnimationFrame 기반)
    function rollingAnimate() {
        if (!isPaused) {
            // 왼쪽으로 움직이기 위해 X좌표를 감소
            translateX -= speed;
            // 최대 이동 가능 거리(전체 길이의 절반: 클론된 슬라이드를 감안)
            const maxScroll = swiperRolling.scrollWidth / 2;
            // 슬라이드가 maxScroll을 넘으면 위치 초기화(무한 반복처럼 보이게)
            if (Math.abs(translateX) >= maxScroll) {
                translateX = 0; // 반복
            }
            // 슬라이드 wrapper에 transform 적용해서 실제로 이동시킴
            swiperRolling.style.transform = `translateX(${translateX}px)`;
        }
        // 다음 프레임에도 이 함수를 반복 호출(애니메이션 루프)
        requestAnimationFrame(rollingAnimate);
    }

    // 마우스가 슬라이드 영역 위에 올라갔을 때 멈춤
    swiperWrapper.addEventListener("mouseenter", () => {
        isPaused = true;
    });
    // 마우스가 슬라이드 영역을 벗어나면 다시 움직임
    swiperWrapper.addEventListener("mouseleave", () => {
        isPaused = false;
    });
    // 슬라이드 롤링애니메이션 시작
    rollingAnimate();

    // section5 fadeSlide부분 -------------------------------------------------------------
    const FadeMapSwiper = new Swiper('.swiper4', {
        loop: true,
        autoplay: {
            delay: 4000
        },
        effect: 'fade',
        speed: 2000,
    });

    // footer familysite부분 --------------------------------------------------------------
    // 메뉴토글기능 ------------------------------------------
    $('.footer-familysite').on('click', function(e) {
        e.preventDefault();

        if($(this).find('.familysite-menu').is(':visible')) {
            $(this).find('.familysite-menu').hide();
        }
        else {
            $(this).find('.familysite-menu').fadeIn();
        }

        // familysite +회전 부분
        $(this).toggleClass('rotate');
    });

    // 밑에건 위의 제이쿼리방식다 다르게 바닐라 자바스크립트형식으로 다시 한건데 둘다 클릭 이벤트 기능이 있어서
    // 중복되서 미디어쿼리에선 충돌나서 작동안함 그래서 위에 제이쿼리와 같은 형식으로
    // $(this).toggleClass('rotate'); 이거 추가하니깐 된다 공부되니 밑에껀 안지운다
    // // familysite +회전 부분 -----------------------------------
    // const familysiteRotate = document.querySelector('.footer-familysite');

    // familysiteRotate.addEventListener('click', (e) => {
    //     e.preventDefault();
    //     familysiteRotate.classList.toggle('rotate');
    // });

    // top 부분 --------------------------------------------------------------------------
    // 사용할 jQuery 객체는 미리 변수에 담아두면 성능에 유리
    const $window = $(window);
    const $scrollTop = $('.scroll-top');
    const $footer = $('footer');
    const $wrap = $('#wrap');

    // 1. 맨 위로 스크롤
    $scrollTop.on('click', function(e) {
        // a 태그의 기본 동작(URL에 # 추가)을 막음
        e.preventDefault(); 
        $('html, body').animate({ scrollTop: 0 }, 300);
    });

    // 2. 스크롤 위치에 따라 버튼 상태 변경
    $window.on('scroll', function() {
        const scrollPos = $window.scrollTop();
        const windowHeight = $window.height();
        const documentHeight = $(document).height();

        // 버튼 보이기/숨기기 (클래스로 제어)
        $scrollTop.toggleClass('is-hidden', scrollPos <= 900);

        // 푸터 위치에 따른 버튼 위치 조정
        const footerHeight = $footer.outerHeight();
        const isAtBottom = scrollPos + windowHeight > documentHeight - footerHeight;

        function getRightGutter() {
            // #wrap의 전체 너비를 가져옴(padding과 border 포함)
            const wrapWidth = $wrap.outerWidth();       // 1920
            // 현재 브라우저 뷰포트(창) 전체 너비를 가져옴
            const viewportWidth = $(window).width();    // 1905

            // #wrap전체 너비와 뷰포트너비의 차이를 계산
            // 뷰포트가 #wrap보다 넓으면 음수가 될 수 있으므로 Math.max로 최고 0값으로 설정
            // 즉, #wrap보다 뷰포트가 좁을 때만 오른쪽 여백값을 반환
            return Math.max(0, wrapWidth - viewportWidth);
        }

        if (isAtBottom) {
            // 푸터 위에 위치하도록 bottom 값 동적 설정(absolute모드: #wrap기준)
            $scrollTop.addClass('is-at-bottom').css({
                bottom: footerHeight + 20,
                right: getRightGutter() + 20 // 뷰포트보다 #wrap이 넓을 때 오른쪽 여백 보정 + 20px만큼 떨어짐
            });
        }
        else {
            // is-at-bottom 클래스가 없으면 원래 CSS 값으로 돌아감(fixed 모드)
            $scrollTop.removeClass('is-at-bottom').css({
                bottom: '20px',
                right: 20
            });
        }
    });

    // 페이지 로드 시 스크롤 위치를 확인하여 초기 상태 설정
    $window.trigger('scroll');
});