import { Expert, Hero, Layout, Partner, Product, Service, Support, Technologies } from '../../component'

const Home = () => {
  return (
    <Layout>
      <Hero/> 
      <Support/>
      <Service/>
      <Expert/>
      <Technologies/>
      <Product/> 
      <Partner/>       
    </Layout>
  )
}
export default Home