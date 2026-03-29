import '@shopify/ui-extensions/preact';
import {render} from 'preact';

export default function extension() {
  render(<Extension />, document.body);
}

function Extension() {
  const sku = shopify.target.value.merchandise.sku;
  return (
    <s-text>
      SKU: {sku}
    </s-text>
  );
}
