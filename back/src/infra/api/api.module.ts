import { Module } from "@nestjs/common";
import { HttpModule } from "./http/http.module";
import { ServicesModule } from "./services/services.module";

@Module({
  imports: [HttpModule, ServicesModule],
})
export class ApiModule {}