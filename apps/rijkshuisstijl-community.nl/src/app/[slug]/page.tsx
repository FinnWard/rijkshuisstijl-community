import {
  ActionGroup,
  Article,
  Heading,
  Link,
  Paragraph,
  Separator,
  SideNav,
  SideNavItem,
  SideNavLink,
  SideNavList,
  UnorderedList,
  UnorderedListItem,
} from '@rijkshuisstijl-community/components-react';
import { BadgeList, DataBadge } from '@utrecht/component-library-react';
import {
  PageBodyContainer,
  PageBodyContent,
  PageBodyMain,
} from '@rijkshuisstijl-community/storybook/src/templates/design-tokens/PageBody';
import SharedFooter from '@rijkshuisstijl-community/storybook/src/templates/shared/footer';
import SharedHeader from '@rijkshuisstijl-community/storybook/src/templates/shared/header';
import components, { ComponentData } from '@rijkshuisstijl-community/storybook/src/templates/componenten/transform';
import { TokenGroupTable } from '@rijkshuisstijl-community/storybook/src/templates/design-tokens/TokenGroupTable';
import { ThemeSwitcher } from './ThemeSwitcher';
import { IllustrationView } from './IllustrationView';
import { ComponentGuidelines } from './ComponentGuidelines';
import { readGuidelines, type Guidelines } from './readGuidelines';
import './page.css';

const allComponents = components.map((obj) => {
  return {
    ...obj,
  };
});

export function generateStaticParams() {
  return allComponents;
}

export default async function Page({ params }: PageProps<'/[slug]'>) {
  const { slug } = await params;
  const component = allComponents.find((item) => item.slug === slug);

  if (!component) {
    return;
  }

  const guidelines = await readGuidelines(slug);

  return <ComponentPage component={component} guidelines={guidelines} />;
}

interface ComponentPageProps {
  component: ComponentData;
  guidelines?: Guidelines;
}

const ComponentPage = ({ component, guidelines }: ComponentPageProps) => {
  const {
    slug: currentSlug,
    heading,
    figmaURL,
    figmaEmbedURL,
    description,
    storybookURL,
    nldesignsystemURL,
    designTokenDocs,
  } = component;

  const navigation = allComponents.map(({ slug, heading }) => ({
    href: `/${slug}`,
    label: heading,
    current: slug === currentSlug,
  }));

  const designTokensPath = designTokenDocs?.path;

  return (
    <>
      <SharedHeader />
      <PageBodyContainer className="rhc-page-body-container">
        <PageBodyContent className="rhc-page-body-content" layout="side-nav">
          <SideNav className="rhc-side-nav" heading="Submenu">
            <SideNavList>
              {navigation.map(({ href, label }) => (
                <SideNavItem className="rhc-side-nav-item" key={href}>
                  <SideNavLink className="rhc-side-nav-link" href={href}>
                    {label}
                  </SideNavLink>
                </SideNavItem>
              ))}
            </SideNavList>
          </SideNav>
          <PageBodyMain className="rhc-page-body-main">
            <Article className="rhc-page-body-main-article">
              <div className="rhc-page-body-main-title-row">
                <Heading className="page-body-main-heading" level={2}>
                  {heading}
                </Heading>
                <BadgeList
                  aria-label={`Status en oorsprong van ${heading}`}
                  className="rhc-templates-badgelist"
                  role="group"
                >
                  {component.nlStatus && (
                    <DataBadge value={`NLDS Status: ${component.nlStatus}`}>
                      NLDS Status: {component.nlStatus}
                    </DataBadge>
                  )}
                  {component.oorsprong && (
                    <DataBadge value={`Oorsprong: ${component.oorsprong}`}>Oorsprong: {component.oorsprong}</DataBadge>
                  )}
                </BadgeList>
              </div>

              {description && (
                <Paragraph className="rhc-page-body-main-paragraph" purpose="lead">
                  {description}
                </Paragraph>
              )}

              <IllustrationView heading={heading} slug={currentSlug} />

              {guidelines && guidelines.sections.length > 0 && (
                <nav aria-labelledby="op-deze-pagina" className="rhc-component-toc">
                  <Heading className="page-body-main-heading" id="op-deze-pagina" level={3}>
                    Op deze pagina
                  </Heading>
                  <UnorderedList>
                    {guidelines.sections.map(({ id, label }) => (
                      <UnorderedListItem key={id}>
                        <Link href={`#${id}`}>{label}</Link>
                      </UnorderedListItem>
                    ))}
                    <UnorderedListItem>
                      <Link href="#supported-techniques">Ondersteunde technieken</Link>
                    </UnorderedListItem>
                    {designTokenDocs?.path && (
                      <UnorderedListItem>
                        <Link href="#design-tokens">Design tokens</Link>
                      </UnorderedListItem>
                    )}
                  </UnorderedList>
                </nav>
              )}

              {guidelines && <ComponentGuidelines markdown={guidelines.markdown} />}

              <Heading className="page-body-main-heading" level={3} id="supported-techniques">
                Ondersteunde technieken
              </Heading>
              <BadgeList
                aria-label={`Ondersteunde technieken voor ${component.heading}`}
                className="rhc-templates-badgelist"
                role="group"
              >
                {component.frameworks.map((framework) => (
                  <DataBadge key={framework} value={framework}>
                    {framework}
                  </DataBadge>
                ))}
              </BadgeList>
              <Separator />

              <ActionGroup className="action-group" direction="row">
                <span className="action-group-label">Bekijk {heading} in:</span>
                {storybookURL && (
                  <Link href={storybookURL} target="_blank">
                    Storybook
                  </Link>
                )}
                {figmaURL && (
                  <Link href={figmaURL} target="_blank">
                    Figma
                  </Link>
                )}
                {nldesignsystemURL && (
                  <Link href={nldesignsystemURL} target="_blank">
                    NL Design System
                  </Link>
                )}
              </ActionGroup>

              {figmaEmbedURL && (
                <>
                  <Heading className="page-body-main-heading" level={3} id="figma">
                    Figma
                  </Heading>
                  <details>
                    <summary>Bekijk Figma</summary>
                    <iframe
                      aria-label={`De component "${component.heading}" in Figma`}
                      src={figmaEmbedURL}
                      height="450px"
                      width="100%"
                      allowFullScreen
                      frameBorder={0}
                    ></iframe>
                  </details>
                </>
              )}
              {designTokensPath ? (
                <>
                  <Heading className="page-body-main-heading" level={3} id="design-tokens">
                    Design Tokens
                  </Heading>
                  <ThemeSwitcher />
                  <TokenGroupTable path={designTokensPath} />
                </>
              ) : null}
            </Article>
          </PageBodyMain>
        </PageBodyContent>
      </PageBodyContainer>
      <SharedFooter />
    </>
  );
};
