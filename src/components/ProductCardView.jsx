
export const ProductCardView = ({handler,id,name,description,price}) => {
   
  const onAddProduct = (product) =>{
    handler(product)
  }

  return (
    <>
          <div className="card">
              <div className="card-body">
                  <h5 className="card-Title">{name}</h5>
                  <p className="card-text">{description}</p>
                  <p className="card-text">{price}</p>
                  <button className="btn btn btn-primary" 
                  onClick={() => onAddProduct({id,name,description,price})}> Agregar</button>
              </div>
          </div>

    </>
  )
}
