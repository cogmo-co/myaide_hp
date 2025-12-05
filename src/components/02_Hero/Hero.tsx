import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import {
  HeroContainer,
  HeroTitle,
  HeroDescription,
  MobileBreak,
  SliderContainer,
  SlideItem,
  SlideImage,
  AuroraOrb,
} from './Hero.styles';

import mockup3 from '../../assets/app-mockup_3.png';
import mockup4 from '../../assets/app-mockup_4.png';
import mockup5 from '../../assets/app-mockup_5.png';
import mockup6 from '../../assets/app-mockup_6.png';
import mockup7 from '../../assets/app-mockup_7.png';
import mockup8 from '../../assets/app-mockup_8.png';

const images = [mockup3, mockup4, mockup5, mockup6, mockup7, mockup8];

const Hero = () => {
  return (
    <HeroContainer>
      <AuroraOrb />
      <HeroTitle>트레이닝의 모든 것,
        <MobileBreak /> 한 곳에서
      </HeroTitle>
      <HeroDescription>
        데이터 분석 기반 기능운동평가,<MobileBreak /> 맞춤 프로그램, 일정까지 한 번에!<br />
        <MobileBreak />
        트레이너의 전문성을 확장시키는<MobileBreak /> 스마트 비서, MyAide입니다.
      </HeroDescription>

      <SliderContainer>
        <Swiper
          modules={[Autoplay]}
          slidesPerView={1.6}
          centeredSlides={true}
          loop={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          breakpoints={{
            480: {
              slidesPerView: 2,
            },
            768: {
              slidesPerView: 3,
            },
          }}
        >
          {images.map((image, index) => (
            <SwiperSlide key={index}>
              <SlideItem>
                <SlideImage src={image} alt={`App screenshot ${index + 1}`} />
              </SlideItem>
            </SwiperSlide>
          ))}
        </Swiper>
      </SliderContainer>
    </HeroContainer>
  );
};

export default Hero;
