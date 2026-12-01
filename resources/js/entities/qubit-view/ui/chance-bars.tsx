import { useT } from "@/shared/i18n";

type ChanceBarsProps = {
  // chance of getting 0, whole percent
  zero: number;
};

export const ChanceBars = ({ zero }: ChanceBarsProps) => {
  const t = useT();

  return (
    <div className="chances">
      <div className="chance">
        <span className="chance-name">{t("chance_zero")}</span>
        <span className="chance-track">
          <span
            className="chance-fill chance-zero"
            style={{
              inlineSize: `${zero}%`,
            }}
          />
        </span>
        <span className="chance-value">{zero}%</span>
      </div>
      <div className="chance">
        <span className="chance-name">{t("chance_one")}</span>
        <span className="chance-track">
          <span
            className="chance-fill chance-one"
            style={{
              inlineSize: `${100 - zero}%`,
            }}
          />
        </span>
        <span className="chance-value">{100 - zero}%</span>
      </div>
    </div>
  );
};
