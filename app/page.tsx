import Image from "next/image";
import WebCameraComponent from "./components/web-camera/webCameraComponent";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-white">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16">
        <WebCameraComponent/>
      </main>
    </div>
  );
}
