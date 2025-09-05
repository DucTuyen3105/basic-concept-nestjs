import {ArgumentMetadata, Injectable, Logger, PipeTransform} from "@nestjs/common";

@Injectable()
export class FreezePipe implements PipeTransform{
    private readonly logger = new Logger(FreezePipe.name);
    transform(value: any) {
        //Nếu object bị freeze, việc gán lại giá trị cho property sẽ bị bỏ qua (hoặc báo lỗi ở strict mode).
        this.logger.debug("FreezePipeRunning")
        Object.freeze(value);
        return value;
    }
}