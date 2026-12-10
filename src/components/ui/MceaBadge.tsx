import { FaAward, FaCircleCheck } from 'react-icons/fa6'
import { contact } from '@/data/contact'
import { CredentialBadge } from './CredentialBadge'

/** "Registered with the MCEA", linking to the listing in the MCEA directory. */
export function MceaBadge() {
  return <CredentialBadge title="Registered with the MCEA" href={contact.mcea} icon={<FaAward />} />
}

/** Approved Workshop Scheme (AWS) member, linking to the listing in the AWS directory. */
export function AwsBadge() {
  return <CredentialBadge title="Approved Workshop Scheme" href={contact.aws} icon={<FaCircleCheck />} />
}
