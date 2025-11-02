import { IsOptional, IsString, MinLength, IsBoolean, IsNumber, IsEnum, IsDate, IsUUID } from 'class-validator';

export enum SubscriptionStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  CANCELLED = 'cancelled'
}

export class CreateSubscriptionDto {
  @IsUUID()
  userId!: string;

  @IsEnum(SubscriptionStatus)
  status!: SubscriptionStatus;

  @IsDate()
  startDate!: Date;

  @IsDate()
  endDate!: Date;

}

export class UpdateSubscriptionDto {
  @IsOptional()
  @IsUUID()
  userId?: string | undefined;

  @IsOptional()
  @IsEnum(SubscriptionStatus)
  status?: SubscriptionStatus | undefined;

  @IsOptional()
  @IsDate()
  startDate?: Date | undefined;

  @IsOptional()
  @IsDate()
  endDate?: Date | undefined;

}

export class SubscriptionResponseDto {
  id!: string;
  userId!: string;
  status!: SubscriptionStatus;
  startDate!: Date;
  endDate!: Date;
  createdAt!: Date;
  updatedAt!: Date;
}
