[ApiController]
[Route("api/v1/[controller]")]
public class ProductsController : ControllerBase {
    private readonly IMediator _mediator;

    public ProductsController(IMediator mediator) {
        _mediator = mediator;
    }

    [HttpGet("{id:guid}")]
    public async Task<IActionResult> GetById(Guid id) {
        var result = await _mediator.Send(new GetProductsByIdQuery(id));
        return Ok(result);
    }
}
