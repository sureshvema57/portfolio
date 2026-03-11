import CertificateCard from "@/components/certificate-card";

export default function Certificates() {
    return (


        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <CertificateCard
                companyName="Cisco"
                recipientName="suresh krishna vemavarapu"
                courseName="Python Essentials 1"
                issueDate={new Date('2025-15-05')}
                certificateId=""
                certLink="https://drive.google.com/file/d/1LI0bqDUrLmc18LYh7pAExVeG3S_wcKBC/view?usp=drive_link"
            />
                <CertificateCard
                companyName="Letsupgrade"
                recipientName="suresh krishna vemavarapu"
                courseName="python Bootcamp"
                issueDate={new Date('2025-31-05')}
                certificateId="LUEPYTMAY1251735"
                certLink="https://drive.google.com/file/d/1rpzAudQ5pYUiNO4Iz2eVNMbalNMK8WQa/view?usp=drive_link"
             />
               <CertificateCard
                companyName="Cicso"
                recipientName="suresh krishna vemavarapu"
                courseName="Essentials 2"
                issueDate={new Date('2025-08-06')}
                certificateId=""
                certLink="https://drive.google.com/file/d/1VPs8kk136DRXFNUS3Vj8DA7FTTA6gzKO/view?usp=drive_link"
            /> 
               <CertificateCard
                companyName="lets upgrade "
                recipientName="suresh krishna vemavrapu"
                courseName="HTML & CSS"
                issueDate={new Date('2025-31-05')}
                certificateId="LUEGENMAY"
                certLink="https://drive.google.com/file/d/1Pwq7G-bQp2BOEb5GG678lsFyqvlnfih6/view?usp=drive_link"
            />
             <CertificateCard
                companyName="Microsoft"
                recipientName="suresh krishna vemavrapu"
                courseName="Microsoft Azure Essentials"
                certLink="https://drive.google.com/file/d/1TCdXHo2dGvcXI6jR_jxmiYyryQ4JYXgd/view?usp=drive_link"
            />
        </div>

    );
}
