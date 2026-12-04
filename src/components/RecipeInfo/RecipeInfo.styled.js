import styled from "styled-components";
export const RecepiInfoStyle = styled.li`
  background-color: ${(props) => (props.$primary ? "pink" : "black")};

  width: 300px;
  & p,
  h1,
  h2,
  h3 {
    margin: 0;
  }
  & img {
    width: 100%;
    height: 320px;
  }
`;
