import { Section } from "./Section";
import "./App.css";
export default function App() {
  return (
    <>
      <div className="app">
        <h1>Logo</h1>
        <Section title="블로그" content="블로그내용" />
        <Section title="뉴스" content="뉴스내용" />
        <Section title="포스트" content="포스트내용" />
        <Section title="쇼핑" content="쇼핑내용" />

      </div>
    </>
  );
}
