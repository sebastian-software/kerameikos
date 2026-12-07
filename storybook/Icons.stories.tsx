import type { Meta, StoryObj } from "@storybook/react-vite"
import { Band, BandHeader } from "kerameikos/react"
import { ProductIcon } from "./ProductIcon"
import icons from "./product-icons.json"

function ProductIcons() {
  return (
    <Band className="ins-chapter ins-icon-library" aria-labelledby="product-icons-title">
      <BandHeader
        id="product-icons-title"
        title="Product icons"
        lede="Use Streamline Ultimate Light for editorial product icons. Start with the role, then use the same motif wherever that role appears."
      />
      <dl className="ins-icon-catalog">
        {icons.map(({ role, label, purpose, asset, source }) => (
          <div key={role}>
            <dt><ProductIcon role={role} />{label}</dt>
            <dd>{purpose}</dd>
            <dd><a href={source}>{asset}</a></dd>
          </div>
        ))}
      </dl>
      <p className="ins-icon-catalog-note">
        <a href="https://www.streamlinehq.com/icons/streamline-light">Streamline Ultimate Light</a>
        {" · "}
        <a href="https://support.streamlinehq.com/licenses/free-license">Asset license</a>
      </p>
    </Band>
  )
}

const meta = { title: "Foundations/Product icons", component: ProductIcons } satisfies Meta<typeof ProductIcons>
export default meta

export const UltimateLight: StoryObj<typeof meta> = {}
