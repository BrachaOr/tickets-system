using Microsoft.AspNetCore.Mvc;
using TicketsApi.Dtos;
using TicketsApi.Models;
using TicketsApi.Services;

namespace TicketsApi.Controllers;

[ApiController]
[Route("api/[controller]")]  
public class TicketsController : ControllerBase
{
    private readonly ITicketService _service;

    public TicketsController(ITicketService service) => _service = service;

    [HttpGet]
    public async Task<ActionResult<List<TicketDto>>> GetAll(
        [FromQuery] TicketStatus? status,
        [FromQuery] Urgency? urgency,
        [FromQuery] string? search)
    {
        return Ok(await _service.GetAllAsync(status, urgency, search));
    }

    [HttpPost]
    public async Task<ActionResult<TicketDto>> Create(CreateTicketDto dto)
    {
        var created = await _service.CreateAsync(dto);
        return Ok(created);
    }

    [HttpPatch("{id:int}/status")]
    public async Task<ActionResult<TicketDto>> UpdateStatus(int id, UpdateStatusDto dto)
    {
        var updated = await _service.UpdateStatusAsync(id, dto.Status);
        return updated is null ? NotFound() : Ok(updated);
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var deleted = await _service.DeleteAsync(id);
        return deleted ? NoContent() : NotFound();
    }
}