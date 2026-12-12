import styled from 'styled-components';
import defaultImg from '../images/car-1.jpeg';

const StyledHero = styled.header`
  min-height: 62vh;
  background: linear-gradient(
      to bottom,
      rgba(11, 13, 18, 0.55) 0%,
      rgba(11, 13, 18, 0.45) 45%,
      rgba(11, 13, 18, 0.96) 100%
    ),
    url(${props => (props.img ? props.img : defaultImg)}) center/cover no-repeat;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 5rem 1.5rem 3rem;
  position: relative;
`;

export default StyledHero;
