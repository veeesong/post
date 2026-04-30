import styled from "styled-components";

// 전체 배경
export const Container = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 0 auto;
  width: 393px;
  height: 100vh;
  background: linear-gradient(180deg, #ffb33a 0%, #ffe4b8 100%);
`;

// 흰색 종이 부분
export const Body = styled.div`
  margin-top: 25px;
  border-radius: 27px;
  background: #fff;
  width: 331px;
  height: 744px;
  display: flex;
  flex-direction: column;
  padding: 20px;
  box-sizing: border-box; /* 패딩이 박스 크기에 포함되게 함 */
`;

// 제목 입력창
export const TitleInput = styled.input`
  width: 100%;
  border: none;
  border-bottom: 2px solid #ffb33a;
  font-size: 18px;
  font-weight: 700;
  text-align: center;
  padding: 10px 0;
  outline: none; /* 클릭했을 때 파란 테두리 제거 */

  &::placeholder {
    color: #ccc;
  }
`;

// 본문 입력창
export const ContentInput = styled.textarea`
  margin-top: 20px;
  width: 89%;
  height: 450px;
  border: 2px solid #ffb33a;
  border-radius: 15px;
  padding: 15px;
  outline: none;
  resize: none; /* 사용자가 크기 조절 못하게 고정 */
  font-family: Pretendard;
  font-size: 14px;
`;

// 작성하기 버튼
export const DeleteBtn = styled.div`
  width: 145px;
  height: 36px;
  border-radius: 30px;
  border: 2px solid #ffb33a;
  background: #fff1db;
  color: #ffb33a;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 40px auto 0;
  cursor: pointer;

  &:hover {
    background: #ffb33a;
    color: #fff;
  }
`;
