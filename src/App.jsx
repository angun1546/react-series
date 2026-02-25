import { Button } from "./components/Button";
import { Button1 } from "./components/Button1";

export default function App() {
  return (
    <>
      <div>
        App
        <Button size="large" color="#28a745" text="클릭" icon="🚗" />
        <Button color="black" text="클릭못함" icon="🛵" />
      </div>
      <div>
        BTN2
        <Button1 color="#ff00ff" size="large">
          →클릭
        </Button1>
        <Button1 color="gray" size="취소">
          <Button1 color="gray" size="전송">
            <Button1 color="gray" size="뒤로가기">
            </div>
          </>
          );
}
//sum(1,2,2,4);
//sum(5,10);
//function sum(a,b,c,d){
//  return a+b+c+d;
//}
