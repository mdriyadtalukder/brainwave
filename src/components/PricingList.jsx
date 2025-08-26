import { check } from "../assets";
import { pricing } from "../constants";
import Button from "./Button";

const PricingList = () => {
  return (
    <div className="flex gap-6 flex-wrap justify-center">
      {pricing.map((item) => (
        <div
          key={item.id}
          className="flex flex-col justify-between w-full max-w-sm bg-n-8 border border-n-6 rounded-2xl p-8 shadow-lg transition-transform hover:scale-105 hover:shadow-2xl"
        >
          {/* Title */}
          <h4 className="h4 mb-4 text-center font-semibold text-color-1">
            {item.title}
          </h4>

          {/* Description */}
          <p className="body-2 mb-6 text-n-1/70 text-center min-h-[4rem]">
            {item.description}
          </p>

          {/* Price */}
          {item.price && (
            <div className="flex items-end justify-center mb-6 gap-2">
              <span className="h3">$</span>
              <span className="text-[4.5rem] leading-none font-bold">
                {item.price}
              </span>
            </div>
          )}

          {/* Button */}
          <Button
            className={`w-full mb-6 ${item.price && 'text-black'}`}
            href={item.price ? "/pricing" : "mailto:contact@jsmastery.pro"}
            white={!!item.price}
          >
            {item.price ? "Get started" : "Contact us"}
          </Button>

          {/* Features */}
          <ul className="flex-1 flex flex-col gap-4">
            {item.features.map((feature, index) => (
              <li
                key={index}
                className="flex items-start gap-4 border-t border-n-6 pt-4"
              >
                <img src={check} width={24} height={24} alt="Check" />
                <p className="body-2">{feature}</p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default PricingList;
