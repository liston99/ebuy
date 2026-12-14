type ButtonProps = {
  children: string,
  width: string,
  onClick?: () => void 
};


function Button({children, width, onClick}: ButtonProps){
    return (
        <button onClick={onClick} style={{width: width}} className="bg-amber-600 rounded-md h-8 mt-2 cursor-pointer font-medium hover:bg-amber-700">
            {children}
        </button>
    )
}

export default Button;