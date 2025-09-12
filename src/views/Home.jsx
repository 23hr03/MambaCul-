import { Layout } from "../components/Layout";

const Home = () =>{

    return (
        <Layout>
            <section className="hero">
               <h2>Lleva la pasión de los más grandes</h2>
               <p>Messi, Kobe y el Barça en un solo lugar.</p>
               <button>Explorar Tienda</button>
             </section>
        
             <section className="destacados">
               <h3>Productos destacados</h3>
               <div className="cards">
                 <div className="card">Colección Messi</div>
                 <div className="card">Kobe Barça Edition</div>
                 <div className="card">Novedades Barça</div>
               </div>
             </section>
        </Layout>
    )
}

export {Home}