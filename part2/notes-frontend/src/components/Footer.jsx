import styled from "@emotion/styled";

const FooterBox = styled.div`
  background: Chocolate;
  padding: 1em;
  margin-top: 1em;
`;

const Footer = () => {
  return (
    <FooterBox>
      <p>
        Note app, Department of Computer Science, University of Helsinki 2025
      </p>
    </FooterBox>
  );
};

export default Footer;
