export type PropsItem = {
    product_name: string, product_price: number, product_description: string, url: string, id: string
}
export type AdminFormChangeProps = PropsItem & {
  closeForm: () => void
}