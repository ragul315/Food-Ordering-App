import "./Pagination.css"
interface PaginationProps{
    page:number;
    limit:number;
    totalPage:number;
    setPage:(newPage:number)=>void;
    setLimit:(newPage:number)=>void;

}


function Pagination({page,limit,totalPage,setPage,setLimit}:PaginationProps){
    return(
        <div className="pagination">
        <button disabled={page === 1} onClick={() => setPage(page -1)}>
            Previous
        </button>
        <span>Page {page}</span>
        <button disabled={page>=totalPage} onClick={() => setPage(page+1)}> Next</button>
        <select  value={limit} onChange={(e)=>setLimit(Number(e.target.value))}>
            <option value={5}>5 per page</option>
            <option value={10}>10 per page</option>
            <option value={15}>20 per page</option>
        </select>
      </div>
    )
}
export default Pagination;