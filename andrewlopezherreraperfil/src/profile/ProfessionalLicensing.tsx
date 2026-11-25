import React from "react";
import { useTranslation } from "react-i18next";
import professionalLicensingInfo from "../information/professionalLicensing.json";
import Link from "antd/es/typography/Link";

type LicensingInfo = typeof professionalLicensingInfo;
type LicensingKey = keyof LicensingInfo;

interface DataType {
  key: string;
  label: string;
  data: string;
}

const ProfessionalLicensing: React.FC = () => {
  const { t } = useTranslation();

  const dictionary: LicensingKey[] = [
    "nameInstitute",
    "licensingId",
    "emailCPIC",
    "emailCommission",
    "webSiteCommission",
    "webSiteCollege",
  ];

  const data: DataType[] = dictionary.map((word) => ({
    key: word,
    label: t(`profile.professionalLicensing.${word}`),
    data: String(professionalLicensingInfo[word]),
  }));

  return (
    <section className="professionalSection">
      <h2 className="profileTittles">
        {t("profile.professionalLicensing.title")}
      </h2>
      <span>{t("profile.professionalLicensing.description")}</span>
      <div className="professionalTable">
        <div className="professionalRow">
          <div className="professionalLabel">{data[0].label}</div>
          <div className="professionalValue">{data[0].data}</div>
        </div>
        <div className="professionalRow">
          <div className="professionalLabel">{data[1].label}</div>
          <div className="professionalValue">{data[1].data}</div>
        </div>
        <div className="professionalRow">
          <div className="professionalLabel">{data[2].label}</div>
          <div className="professionalLabel">
            <Link href={`mailto:${data[2].data}`}>{data[2].data}</Link>
          </div>
        </div>
        <div className="professionalRow">
          <div className="professionalLabel">{data[3].label}</div>
          <div className="professionalLabel">
            <Link href={`mailto:${data[3].data}`}>{data[3].data}</Link>
          </div>
        </div>
        <div className="professionalRow">
          <div className="professionalLabel">{data[4].label}</div>
          <div className="professionalLabel">
            <Link href={data[4].data}>{data[4].data}</Link>
          </div>
        </div>
        <div className="professionalRow">
          <div className="professionalLabel">{data[5].label}</div>
          <div className="professionalLabel">
            <Link href={data[5].data}>{data[5].data}</Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfessionalLicensing;