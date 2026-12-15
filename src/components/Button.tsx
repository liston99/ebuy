type ButtonProps = {
  children: string,
  onClick?: () => void 
};


function Button({children, onClick}: ButtonProps){
    return (
        <button onClick={onClick} className="bg-amber-600 rounded-lg px-3 py-1 text-sm cursor-pointer hover:bg-amber-700">
            {children}
        </button>
    )
}

export default Button;