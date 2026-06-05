import ictAuthorityLogo from '@/assets/Partner/ict-authority.png';
import microsoftLogo from '@/assets/Partner/microsoft.png';
import fortinetLogo from '@/assets/Partner/fortinet.png';
import veeamLogo from '@/assets/Partner/veeam.png';
import ciscoLogo from '@/assets/Partner/cisco.png';

import checkpointLogo from '@/assets/Partner/checkpoint.png';
import commvaultLogo from '@/assets/Partner/commvault.png';
import dellLogo from '@/assets/Partner/dell.png';
import hikvisionLogo from '@/assets/Partner/hikvision.png';
import hpLogo from '@/assets/Partner/hp.png';
import hpeLogo from '@/assets/Partner/hpe.png';
import huaweiLogo from '@/assets/Partner/huawei.png';
import ibmLogo from '@/assets/Partner/ibm.png';
import lenovoLogo from '@/assets/Partner/lenovo.png';
import oracleLogo from '@/assets/Partner/oracle.png';
import redhatLogo from '@/assets/Partner/redhat.png';

export type PartnerLogo = {
  name: string;
  logo: string;
};

/** Display order matches Dynatrix business profile partners slide */
export const partnerLogos: PartnerLogo[] = [
  { name: 'ICT Authority', logo: ictAuthorityLogo },
  { name: 'Microsoft', logo: microsoftLogo },
  { name: 'Fortinet', logo: fortinetLogo },
  { name: 'Veeam', logo: veeamLogo },
  { name: 'Cisco', logo: ciscoLogo },
  { name: 'HP', logo: hpLogo },
  { name: 'Check Point', logo: checkpointLogo },
  { name: 'Commvault', logo: commvaultLogo },
  { name: 'Dell', logo: dellLogo },
  { name: 'Hikvision', logo: hikvisionLogo },
  { name: 'IBM', logo: ibmLogo },
  { name: 'Hewlett Packard Enterprise', logo: hpeLogo },
  { name: 'Lenovo', logo: lenovoLogo },
  { name: 'Oracle', logo: oracleLogo },
  { name: 'Huawei', logo: huaweiLogo },
  { name: 'Red Hat', logo: redhatLogo },
];
