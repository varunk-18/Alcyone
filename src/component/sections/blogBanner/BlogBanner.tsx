import "./BlogBanner.css"
interface Props {
  BlogImg: string;
}
const BlogBanner: React.FC<Props> = ({BlogImg}) => {
  return (
    <section className="blog-banner" style={{ backgroundImage: `url(${BlogImg})` }}></section>
  )
}

export default BlogBanner