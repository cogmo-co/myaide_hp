import {
  FooterContainer,
  CompanyName,
  CompanyInfo,
  InfoText,
  Copyright,
} from './Footer.styles';

const Footer = () => {
  return (
    <FooterContainer>
      <CompanyName>코그모 주식회사</CompanyName>
      <CompanyInfo>
        <InfoText>대표이사: 한석규 | 사업자등록번호: 702-87-03690</InfoText>
        <InfoText>인천광역시 미추홀구 인하로 100, 인하대학교 인하드림센터 204A</InfoText>
        <InfoText>✉ official@cogmo.life</InfoText>
      </CompanyInfo>
      <Copyright>© 2024 Cogmo. All rights reserved.</Copyright>
    </FooterContainer>
  );
};

export default Footer;
