import { PageHeading, TextLink } from '@/components/Shared'

export default function MissingPage() {
  return <div className="frame subpage">
    <PageHeading label="404" title="Page not found" intro="This page may have moved. You can find all our rooms and services on the home page."/>
    <TextLink href="/">Back to home</TextLink>
  </div>
}
