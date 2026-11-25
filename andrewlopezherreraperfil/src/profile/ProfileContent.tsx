import "./ProfileContent.css"
import Presentation from "./Presentation";
import Certificates from "./Certificates";
import TechnicalKnowledge from "./TechnicalKnowledge";
import ProfessionalNetworks from "./ProfessionalNetworks";
import TechnicalInterests from "./TechnicalInterests";
import ProfessionalLicensing from "./ProfessionalLicensing";

const ProfileContent : React.FC = () => {

 return (
      <section className="mainContainerProfile">
         <Presentation />
         <ProfessionalLicensing />
         <TechnicalKnowledge />
         <Certificates />
         <ProfessionalNetworks />
         <TechnicalInterests />
      </section>
 )
}

export default ProfileContent;