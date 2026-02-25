import "./Section.css";
import { Card } from "./Card.jsx";
import { Button } from "./Button.jsx";

export function Section(t) {
  return (
    <>
      <section>
        <h2>{t.title}Title</h2>
        <div>{t.content}</div>
        <Card src="https://mbci.notion.site/image/attachment%3A17e269ad-6fc3-474f-81d5-6ef614022672%3Aimage.png?table=block&id=2a272580-8c26-8031-90da-d7be53dabb0a&spaceId=f2b063ab-5763-4522-82a6-f18f4aaa1c70&width=730&userId=&cache=v2" />
        <Button color2="black" text="전송" width="500px" height="100px"/>
        <Button color2="black" text="전송" width="500px" height="100px"/>
      </section>
    </>
  );
}
