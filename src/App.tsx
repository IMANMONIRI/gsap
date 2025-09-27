import { useGSAP } from "@gsap/react";
import gsap from "gsap";
// import { useEffect } from "react";

function App() {
  const timeline = gsap.timeline({ repeat: -1, repeatDelay: 0.5, yoyo: true });

  // useEffect(() => {
  //   const ctx = gsap.context((self) => {
  //     const blue = gsap.to(".bg-blue-600", {
  //       x: 500,
  //       rotate: 360,
  //       repeat: -1,
  //       yoyo: true,
  //       duration: 1,
  //       repeatDelay: 0.5,
  //       ease: "back.inOut",
  //     });
  //     setTimeout(() => {
  //       blue.pause();
  //     }, 200);
  //     gsap.from(".bg-red-600", {
  //       x: -500,
  //       rotate: -360,
  //       repeat: -1,
  //       yoyo: true,
  //       duration: 1,
  //       repeatDelay: 0.5,
  //       ease: "back.inOut",
  //     });
  //     gsap.fromTo(
  //       ".bg-yellow-600",
  //       {
  //         x: -500,
  //         rotate: -360,
  //       },
  //       {
  //         x: 500,
  //         rotate: 360,
  //         repeat: -1,
  //         yoyo: true,
  //         duration: 1,
  //         repeatDelay: 0.5,
  //         ease: "back.inOut",
  //       }
  //     );
  //     timeline.from(".bg-green-600", {
  //       x: -500,
  //       rotate: -360,
  //       duration: 1,
  //       ease: "back.inOut",
  //     });
  //     timeline.to(
  //       ".bg-green-600",
  //       {
  //         x: 500,
  //         rotate: 360,
  //         duration: 1,
  //         ease: "back.inOut",
  //       },
  //       "+=1"
  //     );
  //     gsap.fromTo(
  //       ".bg-cyan-600",
  //       {
  //         x: -500,
  //         rotate: -360,
  //       },
  //       {
  //         x: 500,
  //         rotate: 360,
  //         // repeat: -1,
  //         // yoyo: true,
  //         ease: "back.inOut",
  //         duration: 1,
  //         // stagger: 0.5,
  //         stagger: {
  //           amount: 2,
  //           // grid: [4, 5],
  //           grid: "auto",
  //           // axis: "x",
  //           // ease:"",
  //           from: "center",
  //           repeat: -1,
  //           yoyo: true,
  //         },
  //         // stagger: function (index, target, list) {
  //         //   return index * 0.1;
  //         // },
  //       }
  //     );
  //     const boxes: HTMLElement[] = gsap.utils.toArray(".bg-fuchsia-600");
  //     boxes.forEach((box) => {
  //       gsap.to(box, {
  //         x: 150,
  //         rotate: 360,
  //         scrollTrigger: {
  //           trigger: box,
  //           start: "bottom 80%",
  //           end: "top 20%",
  //           scrub: true,
  //         },
  //       });
  //     });
  //     gsap.effects.aaa(".bg-amber-600", { duration: 1 });
  //   });
  //   return () => ctx.revert();
  // }, []);

  const { contextSafe } = useGSAP(() => {
    const blue = gsap.to(".bg-blue-600", {
      x: 500,
      rotate: 360,
      repeat: -1,
      yoyo: true,
      duration: 1,
      repeatDelay: 0.5,
      ease: "back.inOut",
      inherit: false, // (gsap.defaults) تنظیمات پیش‌فرض نادیده گرفته می‌شن
    });
    setTimeout(() => {
      blue.pause();
    }, 200);
    gsap.from(".bg-red-600", {
      x: -500,
      rotate: -360,
      repeat: -1,
      yoyo: true,
      duration: 1,
      repeatDelay: 0.5,
      ease: "back.inOut",
    });
    gsap.fromTo(
      ".bg-yellow-600",
      {
        x: -500,
        rotate: -360,
      },
      {
        x: 500,
        rotate: 360,
        repeat: -1,
        yoyo: true,
        duration: 1,
        repeatDelay: 0.5,
        ease: "back.inOut",
      }
    );
    timeline.from(".bg-green-600", {
      x: -500,
      rotate: -360,
      duration: 1,
      ease: "back.inOut",
    });
    timeline.to(
      ".bg-green-600",
      {
        x: 500,
        rotate: 360,
        duration: 1,
        ease: "back.inOut",
      },
      "+=1"
    );
    gsap.fromTo(
      ".bg-cyan-600",
      {
        x: -500,
        rotate: -360,
      },
      {
        x: 500,
        rotate: 360,
        // repeat: -1,
        // yoyo: true,
        ease: "back.inOut",
        duration: 1,
        // stagger: 0.5,
        stagger: {
          amount: 2,
          // grid: [4, 5],
          grid: "auto",
          // axis: "x",
          // ease:"",
          from: "center",
          repeat: -1,
          yoyo: true,
        },
        // stagger: function (index, target, list) {
        //   return index * 0.1;
        // },
      }
    );
    const boxes: HTMLElement[] = gsap.utils.toArray(".bg-fuchsia-600");
    boxes.forEach((box) => {
      gsap.to(box, {
        x: 150,
        rotate: 360,
        scrollTrigger: {
          trigger: box,
          start: "bottom 80%",
          end: "top 20%",
          scrub: true,
        },
      });
    });
    gsap.effects.aaa(".bg-amber-600", { duration: 1 });
    gsap.to(".bg-indigo-600", {
      repeat: -1,
      repeatDelay: 0.5,
      ease: "none",
      keyframes: [
        { x: 500, rotate: 360, duration: 1 },
        { x: -500, rotate: -360, duration: 2 },
        { x: 0, rotate: 360, duration: 1 },
      ],
    });
    gsap.to(".bg-lime-600", {
      opacity: 0,
      duration: 1,
      repeat: -1,
      yoyo: true,
      id: "bg-lime-600",
    });
  }, []);
  return (
    <div className="w-full h-[10000px] bg-slate-950 flex flex-col justify-start items-center p-20 gap-4">
      <h1 className="text-5xl text-white font-extrabold">GSAP</h1>
      <div className="flex justify-center items-center gap-4">
        <button
          onClick={() => {
            if (gsap.globalTimeline.paused()) {
              gsap.globalTimeline.play();
            } else {
              gsap.globalTimeline.pause();
            }
          }}
          className="bg-gray-700 px-4 py-2 rounded-lg text-white"
        >
          play all / pause all
        </button>
        <button
          onClick={() => {
            gsap.globalTimeline.timeScale(2); //دو برابر سرعت عادی
          }}
          className="bg-gray-700 px-4 py-2 rounded-lg text-white"
        >
          timeScale all
        </button>
      </div>
      <div className="w-20 h-20 rounded-lg bg-blue-600" />
      <div className="w-20 h-20 rounded-lg bg-red-600" />
      <div className="w-20 h-20 rounded-lg bg-yellow-600" />
      <button
        onClick={() => {
          if (timeline.paused()) {
            timeline.play();
          } else {
            timeline.pause();
          }
        }}
        className="bg-gray-600 px-4 py-2 rounded-lg text-white"
      >
        play / pause
      </button>
      <div className="w-20 h-20 rounded-lg bg-green-600" />
      <div className="grid grid-cols-5 grid-rows-5 gap-2">
        <div className="w-20 h-20 rounded-lg bg-cyan-600" />
        <div className="w-20 h-20 rounded-lg bg-cyan-600" />
        <div className="w-20 h-20 rounded-lg bg-cyan-600" />
        <div className="w-20 h-20 rounded-lg bg-cyan-600" />
        <div className="w-20 h-20 rounded-lg bg-cyan-600" />
        <div className="w-20 h-20 rounded-lg bg-cyan-600" />
        <div className="w-20 h-20 rounded-lg bg-cyan-600" />
        <div className="w-20 h-20 rounded-lg bg-cyan-600" />
        <div className="w-20 h-20 rounded-lg bg-cyan-600" />
        <div className="w-20 h-20 rounded-lg bg-cyan-600" />
        <div className="w-20 h-20 rounded-lg bg-cyan-600" />
        <div className="w-20 h-20 rounded-lg bg-cyan-600" />
        <div className="w-20 h-20 rounded-lg bg-cyan-600" />
        <div className="w-20 h-20 rounded-lg bg-cyan-600" />
        <div className="w-20 h-20 rounded-lg bg-cyan-600" />
        <div className="w-20 h-20 rounded-lg bg-cyan-600" />
        <div className="w-20 h-20 rounded-lg bg-cyan-600" />
        <div className="w-20 h-20 rounded-lg bg-cyan-600" />
        <div className="w-20 h-20 rounded-lg bg-cyan-600" />
        <div className="w-20 h-20 rounded-lg bg-cyan-600" />
      </div>
      <div className="flex flex-col justify-center items-center gap-2">
        <div className="w-20 h-20 rounded-lg bg-fuchsia-600" />
        <div className="w-20 h-20 rounded-lg bg-fuchsia-600" />
      </div>
      <div className="w-20 h-20 rounded-lg bg-amber-600" />
      <div
        className="w-20 h-20 rounded-lg bg-emerald-600"
        onClick={contextSafe((e) => {
          console.log(e);
          gsap.to(e.target, {
            opacity: 0,
            repeat: -1,
            yoyo: true,
            ease: "none",
            duration: 0.3,
          });
        })}
      />
      <div className="w-20 h-20 rounded-lg bg-indigo-600" />
      <div
        className="w-20 h-20 rounded-lg bg-lime-600"
        onClick={contextSafe(() => {
          const id = gsap.getById("bg-lime-600");
          if (id?.paused()) {
            id.play();
          } else {
            id?.pause();
          }
        })}
      />
    </div>
  );
}

export default App;
