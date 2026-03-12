using Microsoft.AspNetCore.Mvc;


[ApiController]
[Route("api/[Controller]")]
public class MasterController: ControllerBase
{
    [HttpGet("gethotels")]
    public async Task<ActionResult<List<Hotels>>> Get()
    {
        List<Hotels> hotels=new()
        {
          new Hotels {Name="nivetha", Id=1, Location="chennai", Price=1000},
          new Hotels {Name="arjun", Id=1, Location="chennai", Price=2000},
          new Hotels {Name="sanakara", Id=1, Location="chennai", Price=3000},
          new Hotels {Name="Taj", Id=1, Location="chennai", Price=4000},
        };
        return Ok(hotels.ToList());
       
    }
}

public class Hotels
{
public string Name {get;set;}
public decimal Price {get;set;}
public string Location {get;set;}
public int Id {get;set;}
}