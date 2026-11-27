using MediatR;

public record GetProductByIdQuery(Guid id) : IRequest<ProductDto>;

public class GetProductByIdQueryHandler: IRequestHandler<GetProductByIdQuery, ProductDto> {

    private readonly IMongoDatabase _mongoDatabase;

    public GetProductByIdQueryHandler(IMongoDatabase mongoDatabase) {
        _mongoDatabase = mongoDatabase;
    }

    public async Task<ProductDto> Handle(GetProductByIdQuery request, CancellationToken cancellationToken) {
        // Optimized Logic for reading data from MongoDB
        return new ProductDto();
    }
}
