import Lottie from 'lottie-react';
import { HeaderContainer, Logo, Title, LogoWrapper, LottieWrapper } from './Header.styles';
import appIcon from '../../assets/app-icon.png';
import runnerAnimation from '../../assets/Treadmill.json';

const Header = () => {
  return (
    <HeaderContainer>
      <LogoWrapper>
        <Logo src={appIcon} alt="MyAide" />
        <Title>MyAide</Title>
      </LogoWrapper>
      <LottieWrapper>
        <Lottie animationData={runnerAnimation} loop={true} />
      </LottieWrapper>
    </HeaderContainer>
  );
};

export default Header;
