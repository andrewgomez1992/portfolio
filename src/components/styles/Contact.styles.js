import styled from "styled-components";

export const ContactContainer = styled.div`
  width: 100%;
  height: 100vh;
  background-color: #fafafa;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 4px;
  scroll-margin-top: 40px;
  /* padding-top: 10px; */

  @media (max-width: 768px) {
    scroll-margin-top: 0px;
  }
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  max-width: 600px;
  width: 100%;
  border-radius: 4px;
  margin-top: 20px;
  box-shadow: rgba(17, 12, 46, 0.15) 0px 48px 100px 0px;
  /* border: 2px solid green; */
  padding: 30px;
  background-color: #fff;
`;

export const FormHeader = styled.div`
  margin-bottom: 20px;

  p {
    /* font-size: 4rem; */
    font-weight: bold;
    display: inline-block;
    border-bottom: 4px solid #29ab87;
    color: #bdbdbd;
  }

  .description {
    color: #bdbdbd;
    font-weight: 600;
    padding-top: 10px;

    span {
      color: #29ab87;
    }
  }
`;

export const Input = styled.input`
  background-color: #eae8e8;
  padding: 10px;
  border-radius: 4px;
  margin-top: 10px;
  margin-bottom: 10px;
`;

export const TextArea = styled.textarea`
  background-color: #eae8e8;
  padding: 10px;
  border-radius: 4px;
`;

export const SubmitButton = styled.button`
  color: #fff;
  font-weight: 600;
  /* border: 2px solid #29ab87; */
  padding: 10px;
  width: 160px;
  margin: 40px auto 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 4px;
  cursor: pointer;
  background-color: #7843e9;

  &:hover {
    background-color: #7843e9;
    color: #fff;
    border-color: #7843e9;
  }
`;
