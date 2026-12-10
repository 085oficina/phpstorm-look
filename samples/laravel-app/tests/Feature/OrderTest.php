<?php

namespace Tests\Feature;

use App\Models\Order;
use Tests\TestCase;

class OrderTest extends TestCase
{
    public function test_lists_open_orders(): void
    {
        Order::factory()->count(3)->create(['status' => 'open']);

        $this->getJson('/orders')->assertOk()->assertJsonCount(3, 'data');
    }
}
