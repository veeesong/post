import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import * as W from "../styles/styledWrite"; // 스타일 보따리 가져오기

const Write = () => {
  const navigate = useNavigate();

  // 1. 상태 상자 만들기 (useState)
  // [현재 값, 값을 바꾸는 열쇠] = 초기값
  const [title, setTitle] = useState(""); // 제목을 담을 상자
  const [content, setContent] = useState(""); // 본문을 담을 상자

  // 3. 뒤로가기 함수 (시안의 왼쪽 화살표 클릭 시)
  const goBack = () => {
    navigate(-1);
  };

  return (
    <W.Container>
      <W.Body>
        {/* 뒤로가기 버튼 이미지 */}
        <div onClick={goBack} style={{ cursor: "pointer", width: "100%" }}>
          <img
            src={`${process.env.PUBLIC_URL}/images/backBtn.svg`}
            alt="back"
            style={{ width: "10px", marginBottom: "20px" }}
          />
        </div>

        {/* 4. 제목 입력창 (상태 상자와 연결!) */}
        <W.TitleInput
          placeholder="제목을 입력해주세요"
          value={title}
          onChange={(e) => setTitle(e.target.value)} // 글자 칠 때마다 title 상자 업데이트
        />

        {/* 5. 본문 입력창 (상태 상자와 연결!) */}
        <W.ContentInput
          placeholder="내용 입력"
          value={content}
          onChange={(e) => setContent(e.target.value)} // 글자 칠 때마다 content 상자 업데이트
        />

        {/* 6. 작성하기 버튼 */}
        <W.DeleteBtn onClick={() => navigate("/")}>작성하기</W.DeleteBtn>
      </W.Body>
    </W.Container>
  );
};

export default Write;
