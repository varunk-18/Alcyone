import { Link } from "react-router-dom";
import { counterImg } from "../../../utils/images";
import "./Counter.css";
import { useEffect, useState, useRef } from "react";


interface AnimatedCounterProps {
  end: number;
  duration?: number;
  startAnimation: boolean;
}
export interface CounterItem {
  value: number;
  suffix?: string;
  text: string;
}

export interface CounterProps {
  counterData: {
    description: string;
    buttonText: string;
    buttonLink: string;
    counters: CounterItem[];
  };
}
const AnimatedCounter: React.FC<AnimatedCounterProps> = ({ end, duration = 2500, startAnimation }) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!startAnimation) return;

    const start = 0;
    const startTime = performance.now();

    const step = (currentTime: number) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const currentValue = Math.floor(start + (end - start) * progress);
      setValue(currentValue);

      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, [startAnimation, end, duration]);

  return <>{value}</>;
};

const Counter = ({ counterData }: CounterProps) => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [start, setStart] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setStart(true);     
          observer.disconnect(); 
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="counter-expert p-0">
      <div
        className="counter_box"
        style={{ backgroundImage: `url(${counterImg})` }}
        ref={sectionRef}
      >
        <div className="container">
          <div className="counter_grid">
            {counterData.counters.map((item, index) => (
              <div className="conter_item" key={index}>
                <h4 className="counter">
                  <AnimatedCounter end={item.value} startAnimation={start} />
                  {item.suffix}
                </h4>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="talk-expert">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="expert_content">
                <p>{counterData.description}</p>
                <Link to={counterData.buttonLink} className="btn btn-primary">
                  <span className="btn_icon">
                    <i className="fa-regular fa-arrow-right"></i>
                  </span>
                  <span className="btn_text">{counterData.buttonText}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Counter;
